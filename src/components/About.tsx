/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function About() {
  const bioPhrases = [
    "I am Moksh Kumar Gupta, a B.Tech student in AI & Data Science and a pioneering AI cinematographer.",
    "Bridging algorithmic precision with dynamic composition, I orchestrate futuristic mythological epics, speculate narrative commercials, and construct high-fidelity cinematic video sequences.",
    "Every camera sweep and lighting coordinate is calibrated with deep procedural intent — transmuting data-driven token fields into raw visual emotion and cinematic awe.",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const lineVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1], // Soft luxury custom cubic ease out
      },
    },
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#0A0A0A] py-36 px-6 sm:px-12 md:px-24 flex flex-col justify-center select-none"
    >
      <div className="max-w-4xl w-full mx-auto relative z-10">
        
        {/* Decorative Grid Line Segment */}
        <div className="w-[80px] h-[1px] bg-[#C5A880]/40 mb-10" />

        {/* Section marker */}
        <span className="font-mono text-[10px] text-[#C5A880] tracking-[0.3em] uppercase block mb-4">
          03 // CINEMATIC PHILOSOPHY
        </span>

        {/* Main interactive scroll text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15% 0px" }}
          className="flex flex-col gap-8 sm:gap-11"
        >
          {bioPhrases.map((phrase, idx) => (
            <div key={idx} className="overflow-hidden">
              <motion.p
                variants={lineVariants}
                className="font-serif italic font-light text-2xl sm:text-3xl md:text-4xl text-zinc-200 leading-relaxed tracking-wide hover:text-[#C5A880]/90 transition-colors duration-300"
              >
                {phrase}
              </motion.p>
            </div>
          ))}
        </motion.div>

        {/* Secondary Details Meta Board */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 text-zinc-500 pt-12 border-t border-zinc-900">
          <div>
            <h4 className="font-mono text-[9px] tracking-widest text-[#C5A880] uppercase mb-2">
              CORE FOUNDATIONS
            </h4>
            <p className="font-mono text-[10px] uppercase leading-relaxed text-zinc-400">
              Text-to-Video Generators / Custom LoRA Training / Temporal Diffusion / Neural Compositing / Cinematic Color Grading
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[9px] tracking-widest text-[#C5A880] uppercase mb-2">
              CREATIVE METHODOLOGY
            </h4>
            <p className="font-mono text-[10px] uppercase leading-relaxed text-zinc-400">
              Unifying ancient Indian lore with deep-tech neural cinematography to create seamless, narrative-driven action.
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[9px] tracking-widest text-[#C5A880] uppercase mb-2">
              REPRESENTED SPECS
            </h4>
            <p className="font-mono text-[10px] uppercase leading-relaxed text-zinc-400">
              Spec speculative brand pieces, private series development, mythological epic trailers, and physical product advertising.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
