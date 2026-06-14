/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CanvasStage from "./components/CanvasStage";
import SelectedWork from "./components/SelectedWork";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <main className="relative w-full min-h-screen bg-[#0A0A0A] text-[#FAF9F6] selection:bg-[#C5A880]/90 selection:text-[#0A0A0A]">
      {/* Premium subtle noise texture overlay for organic depth */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Keyboard skip link — first focusable element on the page */}
      <a
        href="#selected-work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[60] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#C5A880] focus:text-[#0A0A0A] focus:font-mono focus:text-[10px] focus:tracking-[0.2em] focus:uppercase focus:shadow-lg"
      >
        Skip to work
      </a>

      {/* Floating section navigation */}
      <Navbar />

      {/* 1. Hero Cover Intro */}
      <Hero />

      {/* 2. Sticky Image Sequence scrubbing stage */}
      <CanvasStage />

      {/* 3. Selected Exhibition Work parallax catalog */}
      <SelectedWork />

      {/* 4. Strategic Discipline Scroll Bio */}
      <About />

      {/* 5. Contact Infinite marquee & magnetic CTA button */}
      <Contact />
    </main>
  );
}
