/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useImageSequence } from "../hooks/useImageSequence";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";
import { CaptionThreshold } from "../types";

export default function CanvasStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Hook into the image preloader sequence
  const { images, loadingProgress, isLoading, isFallback } = useImageSequence();

  // Scroll tracking across the 310vh container depth
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out rapid scrolling flicks to eliminate frame strobing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120, // Snappy but buttery
    damping: 32,    // High damping prevents overshoots
    restDelta: 0.0005,
  });

  // Track prefers-reduced-motion states
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  // Map progress to distinct subtitle caption blocks
  // Frame ranges: 
  // Captions slide in from Y=40px, stay sharp, and fade out at Y=-40px
  const opacity1 = useTransform(smoothProgress, [0.03, 0.08, 0.23, 0.28], [0, 1, 1, 0]);
  const yTranslate1 = useTransform(smoothProgress, [0.03, 0.08, 0.23, 0.28], [40, 0, 0, -40]);

  const opacity2 = useTransform(smoothProgress, [0.36, 0.41, 0.58, 0.63], [0, 1, 1, 0]);
  const yTranslate2 = useTransform(smoothProgress, [0.36, 0.41, 0.58, 0.63], [40, 0, 0, -40]);

  const opacity3 = useTransform(smoothProgress, [0.70, 0.75, 0.90, 0.95], [0, 1, 1, 0]);
  const yTranslate3 = useTransform(smoothProgress, [0.70, 0.75, 0.90, 0.95], [40, 0, 0, -40]);

  // If loading and is fallback, but hasn't completed loading yet, can overlay progress
  
  if (prefersReducedMotion) {
    // Accessible view for reduced motion preferences: simple static display or fade transition
    return (
      <section id="sequence-stage" className="bg-[#0A0A0A] w-full py-24 px-6 sm:px-12 md:px-24 border-y border-zinc-900">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          <div>
            <span className="font-mono text-[10px] text-[#C5A880] tracking-[0.3em] uppercase block mb-3">
              01 // REDUCED MOTION PRESENTATION
            </span>
            <h2 className="font-serif italic text-4xl sm:text-5xl text-zinc-100 font-light leading-tight">
              A Studio Crafted For Quiet Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            <div className="border-l border-[#C5A880]/30 pl-6 flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#C5A880]">01 / NEURAL GENESIS</span>
              <h3 className="font-display font-medium text-lg text-zinc-200">Framing Synthetic Light</h3>
              <p className="font-sans text-xs text-zinc-500 leading-relaxed uppercase">
                Translating deep semantic prompt constructs into living, photorealistic frames.
              </p>
            </div>
            
            <div className="border-l border-[#C5A880]/30 pl-6 flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#C5A880]">02 / TEMPORAL CONSISTENCY</span>
              <h3 className="font-display font-medium text-lg text-zinc-200">Locked to Motion</h3>
              <p className="font-sans text-xs text-zinc-500 leading-relaxed uppercase">
                Bridging noise vectors with high frame-rate coherence to prevent flickering artifacts.
              </p>
            </div>

            <div className="border-l border-[#C5A880]/30 pl-6 flex flex-col gap-2">
              <span className="font-mono text-[9px] text-[#C5A880]">03 / SPECULAR MATRIX</span>
              <h3 className="font-display font-medium text-lg text-zinc-200">Refracting Glass & Smoke</h3>
              <p className="font-sans text-xs text-zinc-500 leading-relaxed uppercase">
                Slick material refraction layouts synthesized using customized physical asset checkpoints.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      ref={containerRef}
      id="scroll-stage-anchor"
      className="relative w-full bg-[#0A0A0A]"
      style={{ height: "310vh" }} // Tall canvas scroll stage tracking window
    >
      {/* Pinned Sticky Window layer */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* Responsive Canvas scrubbing engine */}
        <ScrollSequenceCanvas
          progress={smoothProgress}
          images={images}
          isFallback={isFallback}
          isLoading={isLoading}
          loadingProgress={loadingProgress}
        />

        {/* Caption Overlay 1 (0.05 to 0.3) */}
        <motion.div
          style={{ opacity: opacity1, y: yTranslate1 }}
          className="absolute left-6 sm:left-12 md:left-24 bottom-20 sm:bottom-24 max-w-sm sm:max-w-md z-30 pointer-events-none"
        >
          <div className="flex flex-col gap-4 bg-[#0A0A0A]/40 backdrop-blur-xs p-6 border-l border-[#C5A880] w-full">
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#C5A880] uppercase">
              01 // NEURAL PROMPT GENESIS
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl text-zinc-100 font-light leading-tight">
              Framing Synthetic Light
            </h3>
            <p className="font-sans text-xs tracking-wider text-zinc-400 leading-relaxed uppercase">
              Translating deep semantic prompt constructs into living, photorealistic frames. Scroll to scrub the rendering timeline.
            </p>
          </div>
        </motion.div>

        {/* Caption Overlay 2 (0.35 to 0.65) */}
        <motion.div
          style={{ opacity: opacity2, y: yTranslate2 }}
          className="absolute right-6 sm:right-12 md:right-24 bottom-20 sm:bottom-24 max-w-sm sm:max-w-md z-30 pointer-events-none"
        >
          <div className="flex flex-col gap-4 bg-[#0A0A0A]/40 backdrop-blur-xs p-6 border-l border-[#C5A880] w-full">
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#C5A880] uppercase">
              02 // TEMPORAL CONSISTENCY
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl text-zinc-100 font-light leading-tight">
              Locked to Motion
            </h3>
            <p className="font-sans text-xs tracking-wider text-zinc-400 leading-relaxed uppercase">
              Bridging the gap between separate noise vectors. Frame-by-frame temporal stabilization enables slick visual motion.
            </p>
          </div>
        </motion.div>

        {/* Caption Overlay 3 (0.7 to 0.95) */}
        <motion.div
          style={{ opacity: opacity3, y: yTranslate3 }}
          className="absolute left-6 sm:left-12 md:left-24 bottom-20 sm:bottom-24 max-w-sm sm:max-w-md z-30 pointer-events-none"
        >
          <div className="flex flex-col gap-4 bg-[#0A0A0A]/40 backdrop-blur-xs p-6 border-l border-[#C5A880] w-full">
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#C5A880] uppercase">
              03 // THE SPECULAR MATRIX
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl text-zinc-100 font-light leading-tight">
              Glass Refraction Arrays
            </h3>
            <p className="font-sans text-xs tracking-wider text-zinc-400 leading-relaxed uppercase">
              Perfect specular material refractions, fluid simulations, and high-end physics mapped using bespoke diffusion checkpoints.
            </p>
          </div>
        </motion.div>

        {/* Fine background detailing lines to enhance technical visual style */}
        <div className="absolute top-24 left-6 sm:left-12 md:left-24 z-20 pointer-events-none select-none font-mono text-[9px] text-zinc-600 flex flex-col gap-1 hidden md:block">
          <span>CANVAS_STAGE: [sticky_viewport]</span>
          <span>DPR_LIMIT: 2.0 // RETINA_ENABLED</span>
        </div>

        {/* Current status floating indicator */}
        <div className="absolute top-24 right-6 sm:right-12 md:right-24 z-20 pointer-events-none select-none font-mono text-[9px] text-[#C5A880]/60 flex items-center gap-2 hidden md:flex">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-ping" />
          <span>REALTIME RENDER SYNCED</span>
        </div>

      </div>
    </div>
  );
}
