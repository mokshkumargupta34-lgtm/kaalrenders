/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { FRAME_COUNT, getFramePath } from "../types";

export interface LoadProgress {
  loaded: number;
  decoded: number;
  failed: number;
  total: number;
  percent: number;
}

export function useImageSequence() {
  const [loadingState, setLoadingState] = useState<LoadProgress>({
    loaded: 0,
    decoded: 0,
    failed: 0,
    total: FRAME_COUNT,
    percent: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  
  // Keep live storage of loaded HTMLImageElements
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Only run this once on mount
    if (initializedRef.current) return;
    initializedRef.current = true;

    const total = FRAME_COUNT;
    let loaded = 0;
    let decoded = 0;
    let failed = 0;

    const images: HTMLImageElement[] = [];

    const handleProgressUpdate = () => {
      const currentLoaded = loaded;
      const currentDecoded = decoded;
      const currentFailed = failed;
      const finished = currentLoaded + currentFailed;

      const percent = total > 0 ? Math.round(((currentDecoded + currentFailed) / total) * 100) : 100;

      setLoadingState({
        loaded: currentLoaded,
        decoded: currentDecoded,
        failed: currentFailed,
        total,
        percent,
      });

      // If all images finished loading (success + fails)
      if (finished >= total) {
        setIsLoading(false);
        // If more than 80% failed to load, we officially activate generative fallback engine
        if (currentFailed / total > 0.8) {
          setIsFallback(true);
        }
      }
    };

    for (let i = 1; i <= total; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images[i - 1] = img;

      img.onload = () => {
        loaded++;
        handleProgressUpdate();

        // Modern decode API to resolve frame memory allocation and decode off-screen
        img.decode()
          .then(() => {
            decoded++;
            handleProgressUpdate();
          })
          .catch(() => {
            // If browser fails decoding but image loaded, fallback count
            decoded++; 
            handleProgressUpdate();
          });
      };

      img.onerror = () => {
        failed++;
        handleProgressUpdate();
      };
    }

    imagesRef.current = images;

    return () => {
      // Cleanup pointers if unmounting early
      imagesRef.current = [];
    };
  }, []);

  return {
    images: imagesRef.current,
    loadingProgress: loadingState.percent,
    isLoading,
    isFallback,
  };
}
