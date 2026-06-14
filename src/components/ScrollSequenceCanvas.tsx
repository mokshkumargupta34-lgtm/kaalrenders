/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { FRAME_COUNT } from "../types";

export interface ScrollSequenceCanvasProps {
  progress: MotionValue<number>;
  images: HTMLImageElement[];
  isFallback: boolean;
  isLoading: boolean;
  loadingProgress: number;
}

export default function ScrollSequenceCanvas({
  progress,
  images,
  isFallback,
  isLoading,
  loadingProgress,
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastDrawnIndexRef = useRef<number>(-1);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Handle Canvas Resizing & Resolution Scaling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        
        // Cache dimensions
        setDimensions({ width, height });

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;

        // Force immediate redraw on resize
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.resetTransform();
          ctx.scale(dpr, dpr);
          triggerRender(progress.get());
        }
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [images, isFallback, isLoading]);

  // Core drawing router
  const triggerRender = (scrollProgress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width / (Math.min(window.devicePixelRatio || 1, 2));
    const h = canvas.height / (Math.min(window.devicePixelRatio || 1, 2));

    ctx.clearRect(0, 0, w, h);

    if (isFallback) {
      // Draw premium procedural generative 3D visual matching the scroll progress
      renderGenerativeScrollGraphic(ctx, w, h, scrollProgress);
    } else if (images.length > 0) {
      // Compute correct frame index (1 to FRAME_COUNT)
      const frameIndex = Math.min(
        Math.max(Math.round(scrollProgress * (FRAME_COUNT - 1)), 0),
        FRAME_COUNT - 1
      );

      // Performance optimization - do not redraw unless frame changed (only for static loaded images)
      if (frameIndex === lastDrawnIndexRef.current) {
        // Redraw image anyway in case coordinates changed, but we keep tab
      }
      lastDrawnIndexRef.current = frameIndex;

      const img = images[frameIndex];
      if (img && img.complete) {
        drawCoverImage(ctx, img, w, h);
      } else {
        // If specific frame is not loaded yet, draw the closest available loaded frame
        let fallbackImg = null;
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = images[frameIndex - offset];
          if (prev && prev.complete) {
            fallbackImg = prev;
            break;
          }
          const next = images[frameIndex + offset];
          if (next && next.complete) {
            fallbackImg = next;
            break;
          }
        }
        if (fallbackImg) {
          drawCoverImage(ctx, fallbackImg, w, h);
        } else {
          // If completely empty, draw a fallback loading graphic
          renderFallbackLoadingAnimation(ctx, w, h, scrollProgress);
        }
      }
    } else {
      // Draw standby graphic
      renderFallbackLoadingAnimation(ctx, w, h, scrollProgress);
    }
  };

  // object-fit: cover implementation on canvas context
  const drawCoverImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    w: number,
    h: number
  ) => {
    const sWidth = img.naturalWidth || img.width;
    const sHeight = img.naturalHeight || img.height;

    const sRatio = sWidth / sHeight;
    const dRatio = w / h;

    let sx = 0;
    let sy = 0;
    let sw = sWidth;
    let sh = sHeight;

    if (sRatio > dRatio) {
      sw = sHeight * dRatio;
      sx = (sWidth - sw) / 2;
    } else {
      sh = sWidth / dRatio;
      sy = (sHeight - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  };

  // Draw loading state (procedural wireframe globe that expands on scroll)
  const renderFallbackLoadingAnimation = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number
  ) => {
    ctx.strokeStyle = "rgba(197, 168, 128, 0.2)";
    ctx.lineWidth = 1;

    // Grid pattern
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Centered pulsing core
    const cx = w / 2;
    const cy = h / 2;
    const maxRadius = Math.min(w, h) * 0.25;
    
    ctx.beginPath();
    ctx.arc(cx, cy, maxRadius * (0.5 + p * 0.5), 0, Math.PI * 2);
    ctx.strokeStyle = "#C5A880";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text details
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(250, 249, 246, 0.4)";
    ctx.textAlign = "center";
    ctx.fillText("SYNCHRONIZING AUDIO-VISUAL ENGINE", cx, cy + 10);
    ctx.fillText(`${Math.round(p * 100)}%`, cx, cy - 20);
  };

  // High-end Procedural creative coding visual sequence
  const renderGenerativeScrollGraphic = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number
  ) => {
    ctx.fillStyle = "#0A0A0A";
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const baseScale = Math.min(w, h) * 0.35;

    // Ambient blueprint grid
    ctx.strokeStyle = "rgba(197, 168, 128, 0.05)";
    ctx.lineWidth = 0.5;
    const stepCount = 12;
    for (let i = 0; i <= stepCount; i++) {
      const gridX = (w / stepCount) * i;
      ctx.beginPath();
      ctx.moveTo(gridX, 0);
      ctx.lineTo(gridX, h);
      ctx.stroke();

      const gridY = (h / stepCount) * i;
      ctx.beginPath();
      ctx.moveTo(0, gridY);
      ctx.lineTo(w, gridY);
      ctx.stroke();
    }

    // 3D Generative Projection Architecture
    // We compose a magnificent glowing helix torus whose shape morphs based on progress 'p'
    const pointCount = 180;
    const rotationSpeed = p * Math.PI * 2; // Full rotations linked with scroll
    const angleOffset = p * 4;

    // Draw particle stream connecting lines
    ctx.lineWidth = 1;

    // Generate coordinate set first for drawing ribbons and inter-link structures
    const points: Array<{ x2d: number; y2d: number; alpha: number; isAccent: boolean }> = [];

    // Form structure depending on scrolling stages
    // 0.0 -> 0.3: Compact helix sphere
    // 0.3 -> 0.6: Planetary linked ring
    // 0.6 -> 0.8: Liquid river wave
    // 0.8 -> 1.0: Center vortex
    
    let structureType = 0; // 0: helix, 1: torus, 2: wave, 3: vortex
    let interpolation = 0;
    
    if (p < 0.3) {
      structureType = 0;
      interpolation = p / 0.3; // 0 to 1
    } else if (p < 0.6) {
      structureType = 1;
      interpolation = (p - 0.3) / 0.3;
    } else if (p < 0.8) {
      structureType = 2;
      interpolation = (p - 0.6) / 0.2;
    } else {
      structureType = 3;
      interpolation = (p - 0.8) / 0.2;
    }

    for (let i = 0; i < pointCount; i++) {
      const theta = (i / pointCount) * Math.PI * 8; // Multi-wound spiral
      let x3d = 0;
      let y3d = 0;
      let z3d = 0;

      // Draw mathematical geometry architectures based on scrolling phase
      if (structureType === 0) {
        // Spiral Helix
        const radius = baseScale * (0.4 + 0.3 * Math.sin(theta * 0.1));
        x3d = radius * Math.cos(theta + rotationSpeed);
        y3d = (theta * 10 - 120) * (0.8 + 0.4 * interpolation);
        z3d = radius * Math.sin(theta + rotationSpeed);
      } else if (structureType === 1) {
        // Torus / Planetary Linked Orbit Ring
        const r1 = baseScale * 0.7; // Outer radius
        const r2 = baseScale * 0.15; // Inner radius
        x3d = (r1 + r2 * Math.cos(theta * 3 + angleOffset)) * Math.cos(theta + rotationSpeed * 0.5);
        y3d = r2 * Math.sin(theta * 3 + angleOffset);
        z3d = (r1 + r2 * Math.cos(theta * 3 + angleOffset)) * Math.sin(theta + rotationSpeed * 0.5);
      } else if (structureType === 2) {
        // Continuous flowing wave mesh
        const widthRange = w * 0.8;
        x3d = -widthRange / 2 + (i / pointCount) * widthRange;
        y3d = Math.sin(theta + rotationSpeed * 2) * baseScale * 0.4;
        z3d = Math.cos(theta + rotationSpeed) * baseScale * 0.2;
      } else {
        // Intricate Centered Vortex
        const radius = baseScale * 0.9 * Math.max(0.01, 1 - i / pointCount);
        const spiralAngle = theta + rotationSpeed * 3;
        x3d = radius * Math.cos(spiralAngle);
        y3d = radius * Math.sin(spiralAngle) * 0.2;
        z3d = -baseScale * 0.5 + (i / pointCount) * baseScale;
      }

      // Simple 3D Rotation matrices (Yaw and Pitch based on progress)
      const yaw = rotationSpeed * 0.15 + 0.4;
      const pitch = 0.5 + Math.sin(p * Math.PI) * 0.3;

      // Rotate around X-axis
      let yNew = y3d * Math.cos(pitch) - z3d * Math.sin(pitch);
      let zNew = y3d * Math.sin(pitch) + z3d * Math.cos(pitch);

      // Rotate around Y-axis
      let xNew = x3d * Math.cos(yaw) + zNew * Math.sin(yaw);
      zNew = -x3d * Math.sin(yaw) + zNew * Math.cos(yaw);

      // Perspective projection
      const depth = zNew + baseScale * 2.5;
      const perspectiveScale = (baseScale * 2) / Math.max(0.1, depth);
      const x2d = cx + xNew * perspectiveScale;
      const y2d = cy + yNew * perspectiveScale;

      // Alpha depth transparency
      const alpha = Math.min(Math.max((zNew + baseScale) / (baseScale * 2), 0.1), 0.95);
      const isAccent = i % 12 === 0;

      points.push({ x2d, y2d, alpha, isAccent });
    }

    // Render connection lines dynamically for fluid mesh grids
    ctx.strokeStyle = "rgba(197, 168, 128, 0.12)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      if (i === 0) {
        ctx.moveTo(pt.x2d, pt.y2d);
      } else {
        ctx.lineTo(pt.x2d, pt.y2d);
      }
    }
    ctx.stroke();

    // Render nodes
    points.forEach((pt, idx) => {
      ctx.beginPath();
      // Increase size on scroll speed / accelerator
      const size = pt.isAccent ? 3.5 : 1.2;
      ctx.arc(pt.x2d, pt.y2d, size, 0, Math.PI * 2);
      
      if (pt.isAccent) {
        ctx.fillStyle = `rgba(197, 168, 128, ${pt.alpha})`;
        ctx.shadowColor = "#C5A880";
        ctx.shadowBlur = 8;
      } else {
        ctx.fillStyle = `rgba(250, 249, 246, ${pt.alpha * 0.55})`;
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    });

    // Reset shadow
    ctx.shadowBlur = 0;

    // Draw digital coordinates/labels to enrich visual aesthetic in a literal editorial vibe
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(197, 168, 128, 0.4)";
    ctx.textAlign = "left";
    ctx.fillText(`AXIS_ROT_Y: ${(rotationSpeed * 0.15).toFixed(4)}RAD`, 30, h - 50);
    ctx.fillText(`PROG_SEGMENT: ${p.toFixed(4)}`, 30, h - 35);
    ctx.fillText(`RENDER_MODE: GENERATIVE_MESH_V4`, 30, h - 20);

    ctx.textAlign = "right";
    ctx.fillText(`LATENCY_TICK: ${(16.6).toFixed(1)}MS`, w - 30, h - 20);
    ctx.fillText(`W_BACKING_SIZE: ${Math.round(w)}x${Math.round(h)}`, w - 30, h - 35);
  };

  // Subscribe to Framer Motion progress value updates
  useMotionValueEvent(progress, "change", (latest) => {
    // Only schedule draw if not already drawing this frame
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    animationFrameRef.current = requestAnimationFrame(() => {
      triggerRender(latest);
      animationFrameRef.current = null;
    });
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-[#0a0a0a]"
      style={{ minHeight: "100vh" }}
    >
      <canvas
        ref={canvasRef}
        id="scrubCanvas"
        className="w-full h-full block object-cover select-none pointer-events-none"
        style={{
          width: dimensions.width ? `${dimensions.width}px` : "100%",
          height: dimensions.height ? `${dimensions.height}px` : "100%",
        }}
      />

      {/* Embedded on-brand load gate */}
      {isLoading && images.length > 0 && (
        <div id="canvasPreloader" className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a]">
          <div className="flex flex-col items-center gap-6 max-w-sm w-full px-8">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C5A880]/70 uppercase animate-pulse">
              Buffering Interactive Sequence
            </span>
            
            <div className="w-full h-[2px] bg-[#1a1a1a] rounded-full overflow-hidden relative">
              <div
                className="h-full bg-[#C5A880] transition-all duration-300 ease-out"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <div className="flex justify-between w-full font-mono text-[10px] text-zinc-500">
              <span>DECODING BITSTREAM</span>
              <span>{loadingProgress}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
