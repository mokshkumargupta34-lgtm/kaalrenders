/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import type { MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Work", href: "#selected-work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Switch the nav from transparent to glass once the hero is mostly out of view
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
      className="fixed top-4 left-4 right-4 z-50 flex justify-center pointer-events-none"
    >
      <nav
        aria-label="Primary"
        className={`pointer-events-auto flex items-center justify-between gap-4 sm:gap-6 w-full max-w-6xl pl-5 pr-2.5 sm:pl-6 sm:pr-3 py-2.5 rounded-full border transition-colors duration-500 ${
          scrolled
            ? "bg-[#0A0A0A]/80 backdrop-blur-md border-zinc-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.55)]"
            : "bg-transparent border-transparent"
        }`}
      >
        {/* Brand mark */}
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, "#hero")}
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
        >
          <span className="block w-2 h-2 rotate-45 bg-[#C5A880] shadow-[0_0_10px_#C5A880] transition-transform duration-300 group-hover:rotate-[135deg]" />
          <span className="font-display font-semibold text-sm tracking-[0.18em] text-zinc-100 uppercase">
            KAAL<span className="text-[#C5A880]/90"> RENDERS</span>
          </span>
        </a>

        {/* Section links */}
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => scrollTo(e, item.href)}
                className="block px-3 sm:px-4 py-2.5 rounded-full font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase transition-colors duration-200 hover:text-[#C5A880] hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                {item.label}
              </a>
            </li>
          ))}

          {/* Primary CTA */}
          <li>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="group ml-1 sm:ml-2 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#C5A880] font-mono text-[10px] tracking-[0.2em] text-[#0A0A0A] uppercase font-medium transition-colors duration-200 hover:bg-[#d8bd97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
            >
              <span className="hidden sm:inline">Let&apos;s Talk</span>
              <span className="sm:hidden">Talk</span>
              <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
}
