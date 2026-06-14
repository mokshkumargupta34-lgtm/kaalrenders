/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { motion, useSpring } from "motion/react";
import { Mail, ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { SocialLink } from "../types";

export default function Contact() {
  const emailAddress = "mokshmamta.ma@gmail.com";
  
  const socialLinks: SocialLink[] = [
    { name: "YOUTUBE CHANNEL", url: "https://youtube.com/@mokshmamt" },
    { name: "INSTAGRAM", url: "https://instagram.com/mokshmamt" },
    { name: "LINKEDIN", url: "https://linkedin.com/in/mokshmamt" },
  ];

  // Magnetic button spring mechanics
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const mX = useSpring(0, { stiffness: 180, damping: 15 });
  const mY = useSpring(0, { stiffness: 180, damping: 15 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    
    // Compute distance from button center position
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Apply high-pull magnetic factor
    mX.set(x * 0.45);
    mY.set(y * 0.45);
  };

  const handleMouseLeave = () => {
    mX.set(0);
    mY.set(0);
    setHovered(false);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0A0A0A] pt-40 pb-16 overflow-hidden select-none border-t border-zinc-950"
    >
      {/* 1. Oversized Infinite Ticker Marquee */}
      <div className="absolute top-0 left-0 w-full overflow-hidden whitespace-nowrap bg-[#0b0b0b] py-6 border-b border-zinc-900 pointer-events-none select-none">
        <div className="flex animate-marquee inline-block">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <p
                key={i}
                className="font-display font-black text-6xl sm:text-7xl text-zinc-900 tracking-tighter uppercase inline-block mx-8"
              >
                GET IN TOUCH <span className="text-[#C5A880]/30">•</span> COLLABORATE <span className="text-[#C5A880]/30">•</span> DIRECT <span className="text-[#C5A880]/30">•</span> EST. MMXXVI <span className="text-[#C5A880]/30">•</span>
              </p>
            ))}
        </div>
      </div>

      <div className="max-w-4xl w-full mx-auto px-6 sm:px-12 md:px-0 text-center flex flex-col items-center mt-12 relative z-10">
        
        <span className="font-mono text-[10px] text-[#C5A880] tracking-[0.3em] uppercase block mb-6">
          04 // EXECUTING THE VISION
        </span>
        
        <h2 className="font-serif italic font-light text-4xl sm:text-6xl md:text-7xl text-zinc-100 tracking-wide leading-tight max-w-2xl mb-12">
          Let&apos;s direct something magnificent.
        </h2>

        {/* 2. Tactile Elastic Magnetic Button */}
        <motion.a
          ref={buttonRef}
          href={`mailto:${emailAddress}`}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative inline-flex items-center justify-center w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-zinc-800 bg-[#0F0F0F] group text-decoration-none shadow-[0_15px_35px_rgba(0,0,0,0.5)] z-20 cursor-pointer"
          style={{ x: mX, y: mY }}
        >
          {/* Pulse Ripple Halo */}
          <div
            className="absolute inset-0 rounded-full border border-[#C5A880]/20 duration-1000 group-hover:scale-110 ease-out transition-transform"
            style={{
              boxShadow: hovered ? "0 0 40px -10px #C5A880" : "none",
            }}
          />

          <div className="flex flex-col items-center gap-1.5 text-center">
            <Mail className="w-6 h-6 text-[#C5A880] mb-2 group-hover:scale-125 transition-transform duration-300" />
            <span className="font-display font-semibold text-sm sm:text-base tracking-widest text-zinc-100">
              EMAIL MOKSH
            </span>
            <span className="font-mono text-[9px] text-[#C5A880] tracking-widest">
              {emailAddress}
            </span>
          </div>
        </motion.a>

        {/* 3. Social Grid and Meta Footer details */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center mt-32 pt-12 border-t border-zinc-900 gap-8">
          
          <div className="flex flex-wrap justify-center sm:justify-start gap-6 sm:gap-8">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1 font-mono text-[10px] text-zinc-500 hover:text-[#C5A880] transition-colors duration-300 tracking-widest"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center sm:items-end font-mono text-[9px] text-zinc-600 gap-1 text-center sm:text-right">
            <span>MOKSH MAMTORA &copy; 2026 // ALL PROJECTS PRESERVED</span>
            <span>AI CINEMATOGRAPHY PLATFORM // SPEC SPECS ACTIVE</span>
          </div>

        </div>
      </div>
    </section>
  );
}
