/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

// Cinematic looping background film for the hero cover
import heroBackgroundVideo from "../assets/video/0614_1_chf3.mp4";

export default function Hero() {
  const words = ["KAAL", "RENDERS"];

  // Send the visitor into the cinematic stage that follows the hero
  const handleScrollDown = () => {
    const target =
      document.querySelector("#scroll-stage-anchor") ||
      document.querySelector("#sequence-stage");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: reduce ? "auto" : "smooth" });
    }
  };
  
  // Custom transition springs and easings for that slow, luxury studio feel
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const wordMaskVariants = {
    hidden: { y: "110%", rotate: 2 },
    visible: {
      y: "0%",
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // Luxury executive easeout
      },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.8,
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.5,
      },
    },
  };

  return (
    <section
      id="hero"
      aria-label="Welcome Introduction"
      className="relative w-full h-screen flex flex-col justify-between items-center bg-[#0A0A0A] px-6 sm:px-12 md:px-24 py-12 select-none overflow-hidden"
    >
      {/* Cinematic looping background film */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src={heroBackgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      {/* Dark scrim to keep the kinetic typography legible over the film */}
      <div
        className="absolute inset-0 z-0 bg-[#0A0A0A]/70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Upper editorial banner header */}
      <div className="relative z-10 w-full flex justify-between items-center pt-2">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#C5A880] font-medium">
          M_M / AI CINEMA PORTFOLIO v3.0
        </span>
        <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-500 hidden sm:block">
          REVEALING MOTION THROUGH GENERATIVE SCROLL
        </span>
        <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-400">
          DELHI, IN
        </span>
      </div>

      {/* Main Kinetic Typography Panel */}
      <div className="w-full flex flex-col items-center justify-center text-center my-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center leading-[0.85] select-none"
        >
          {/* First word container */}
          <div className="overflow-hidden py-3">
            <motion.h1
              variants={wordMaskVariants}
              className="font-display font-bold text-[14vw] sm:text-[11vw] tracking-[-0.04em] text-zinc-100 uppercase"
            >
              {words[0]}
            </motion.h1>
          </div>

          {/* Thin elegant horizontal brand line */}
          <motion.div
            variants={lineVariants}
            className="w-[12vw] sm:w-[8vw] h-[1px] bg-[#C5A880]/40 my-1 origin-center"
          />

          {/* Second word container with editorial accenting */}
          <div className="overflow-hidden py-3">
            <motion.h1
              variants={wordMaskVariants}
              className="font-serif italic text-[15vw] sm:text-[12vw] tracking-tight text-[#C5A880]/90 font-light"
            >
              {words[1]}
            </motion.h1>
          </div>
        </motion.div>

        {/* Subtitle / Tagline Block */}
        <motion.div
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 max-w-xl text-center"
        >
          <p className="font-sans text-[3.2vw] sm:text-[1.1vw] tracking-wider text-zinc-400 leading-relaxed uppercase">
            AI CINEMATOGRAPHER & CONCEPT DIRECTOR SPECIALIZED IN
            <span className="text-zinc-100 font-medium"> PHOTOREALISTIC VIDEO SYNTHESIS </span>
            & HIGH-END KINETIC SEQUENCE RENDERS.
          </p>
        </motion.div>
      </div>

      {/* Adaptive Minimal Scroll Cue */}
      <div className="relative z-10 w-full flex justify-between items-end">
        {/* Left Coordinates details */}
        <div className="font-mono text-[9px] text-zinc-600 hidden md:block">
          <span>LAT_28.7041 &deg; N / LON_77.1025 &deg; E</span>
        </div>

        {/* Center Scroll Track */}
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to begin the cinematic sequence"
          className="group flex flex-col items-center mx-auto md:mx-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-10 gap-2 cursor-pointer bg-transparent rounded-md p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#C5A880]/80 transition-colors group-hover:text-[#C5A880]">
            SCROLL TO COMMENCE
          </span>
          <div className="w-[1px] h-12 bg-zinc-800 relative overflow-hidden">
            <motion.div
              animate={{
                y: ["-100%", "100%"],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute left-0 top-0 w-full h-1/2 bg-[#C5A880] shadow-[0_0_8px_#C5A880]"
            />
          </div>
        </button>

        {/* Right Status */}
        <div className="font-mono text-[9px] text-zinc-600 hidden md:block text-right">
          <span>EST. MMXXVI // ALL CODES OPEN</span>
        </div>
      </div>
    </section>
  );
}
