/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from "react";
import type { MouseEvent } from "react";
import { motion, useSpring, useTransform, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, X, Sliders, Film } from "lucide-react";
import { Project } from "../types";

// Import beauty assets generated earlier
import thumbnailRamayan from "../assets/images/thumbnail_ramayan_1781425546227.jpg";
import thumbnailMahabharat from "../assets/images/thumbnail_mahabharat_1781425565388.jpg";
import thumbnailNike from "../assets/images/thumbnail_nike_1781425581793.jpg";
import thumbnailMagsafe from "../assets/images/thumbnail_magsafe_1781425598377.jpg";
import thumbnailPuma from "../assets/images/thumbnail_puma_zNT1AX4Z4g.jpg";

export default function SelectedWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const projects: Project[] = [
    {
      id: "pro_ramayan",
      title: "RAMAYAN TRAILER",
      category: "Epic Mythological AI Cinema",
      role: "Director & Prompt Architect",
      year: "2026",
      imageUrl: thumbnailRamayan,
      color: "rgba(197, 168, 128, 0.2)",
      youtubeId: "Jb9GF_ZmkkE",
      description: "A hyper-detailed, futuristic cinematic re-imagining of the ancient Indian epic. Created using state-of-the-art text-to-video generative AI pipelines, custom LORAs, and spatial neural rendering."
    },
    {
      id: "pro_mahabharat",
      title: "MAHABHARAT TRAILER",
      category: "Legendary Sanskrit Chronicle",
      role: "Visual Director & VFX Lead",
      year: "2026",
      imageUrl: thumbnailMahabharat,
      color: "rgba(163, 133, 92, 0.2)",
      youtubeId: "i73QwozEvl8",
      description: "An immersive, cinematic voyage into the cosmic dynasties of the Mahabharat saga. Blending high-fidelity synthetic camera sweeps, custom particle fluid sims, and theatrical soundscapes."
    },
    {
      id: "pro_nike",
      title: "NIKE SHOES CONCEPT",
      category: "High-Octane AI Commercial",
      role: "AI Creative Technologist",
      year: "2025",
      imageUrl: thumbnailNike,
      color: "rgba(34, 34, 34, 0.3)",
      youtubeId: "8A4OP5QkFBU",
      description: "An experimental brand speculative short for Nike. Harnessing real-time fluid simulation, neural morph style networks, and dynamic motion tracking for hyper-premium athletic visuals."
    },
    {
      id: "pro_magsafe",
      title: "MAGSAFE POWERBANK AD",
      category: "Sleek Product Visualization",
      role: "3D Synthesizer & Editor",
      year: "2025",
      imageUrl: thumbnailMagsafe,
      color: "rgba(197, 168, 128, 0.15)",
      youtubeId: "dr6mb9LgKS4",
      description: "A minimalist, photo-realistic commercial showcase highlighting structural glass refractions, magnetic docking fields, and luxury material finishes generated completely via neural assets."
    },
    {
      id: "pro_puma",
      title: "PUMA SHOES AD",
      category: "High-Octane AI Commercial",
      role: "AI Creative Technologist",
      year: "2026",
      imageUrl: thumbnailPuma,
      color: "rgba(34, 34, 34, 0.3)",
      youtubeId: "zNT1A-X4Z4g",
      description: "A kinetic AI-generated spot for Puma footwear. Combining neural motion synthesis, dramatic macro product passes, and stylized environmental lighting for a bold, energetic brand statement."
    },
  ];

  // Close modal on Escape press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // While the theater is open: lock body scroll, move focus into the dialog,
  // and restore focus to the triggering card when it closes.
  useEffect(() => {
    if (!activeProject) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = requestAnimationFrame(() => closeBtnRef.current?.focus());

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [activeProject]);

  return (
    <section
      id="selected-work"
      className="relative w-full bg-[#0A0A0A] py-32 px-6 sm:px-12 md:px-24 border-b border-zinc-950"
    >
      {/* Editorial Grid Header */}
      <div className="w-full relative z-10 mb-20 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-zinc-900/60 pb-8">
        <div>
          <span className="font-mono text-[10px] text-[#C5A880] tracking-[0.3em] uppercase block mb-3">
            02 // SYNTHETIC ARCHIVE
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl md:text-6xl text-zinc-100 font-light tracking-wide">
            Featured AI Films
          </h2>
        </div>
        <p className="font-mono text-[10px] text-zinc-500 max-w-xs mt-4 sm:mt-0 leading-relaxed uppercase">
          An elite archive showcasing premium prompt sequencing, cinematic lighting, and custom sound designs.
        </p>
      </div>

      {/* Responsive Work Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 lg:gap-20">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            aria-label={`Play film: ${project.title} — ${project.category}`}
            onClick={() => setActiveProject(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveProject(project);
              }
            }}
            className="rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A]"
          >
            <ProjectCard project={project} index={idx} />
          </div>
        ))}
      </div>

      {/* Cinematic Theater Modal Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/95 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 150, damping: 25 }}
              className="relative w-full max-w-5xl bg-[#0E0E0E] border border-zinc-800 rounded-lg overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="theater-title"
            >
              {/* Modal Top Bar */}
              <div className="flex justify-between items-center bg-[#131313] px-6 py-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <Film className="w-4 h-4 text-[#C5A880]" />
                  <span className="font-mono text-[10px] tracking-widest text-[#C5A880] uppercase">
                    AI FILM THEATER ACTIVE
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={() => setActiveProject(null)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880]"
                  aria-label="Close Theater"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theater Layout */}
              <div className="flex flex-col lg:flex-row">
                
                {/* 16:9 Video Player Screen */}
                <div className="w-full lg:w-[68%] aspect-video bg-black relative">
                  {activeProject.youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${activeProject.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                      title={`${activeProject.title} Cinema Playback`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-zinc-500">
                      NULL BITSTREAM_ID
                    </div>
                  )}
                </div>

                {/* Film Description Sidecard */}
                <div className="w-full lg:w-[32%] p-6 sm:p-8 flex flex-col justify-between bg-[#0E0E0E]">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
                      {activeProject.category}
                    </span>
                    <h3 id="theater-title" className="font-display font-medium text-2xl text-zinc-100 tracking-tight mt-1 mb-4">
                      {activeProject.title}
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed uppercase tracking-wide">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-col gap-3">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-zinc-600">PRODUCTION ROLE</span>
                      <span className="text-[#C5A880] uppercase">{activeProject.role}</span>
                    </div>
                    
                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-zinc-600">YEAR OF RELEASE</span>
                      <span className="text-zinc-300">{activeProject.year}</span>
                    </div>

                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-zinc-600">INPUT PIPELINE</span>
                      <span className="text-zinc-500">NEURAL VIDEO GEN</span>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

// Magnetic & Parallax Interactive Project Card component
interface ProjectCardProps {
  key?: string;
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  // Springs for the luxurious, smooth parallax lag effect
  const mouseX = useSpring(0, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 120, damping: 20 });

  // Transform outputs for subtle, luxury sliding offsets on hover
  const imageX = useTransform(mouseX, (v) => -v * 0.4);
  const imageY = useTransform(mouseY, (v) => -v * 0.4);

  // Counter parallax for the text tag buttons to pull them towards cursor
  const buttonX = useTransform(mouseX, (v) => v * 0.25);
  const buttonY = useTransform(mouseY, (v) => v * 0.25);

  const handleMouseMove = (e: MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalise distance factor relative to card dimension boundaries
    mouseX.set(x * 0.15); // max translation bounds
    mouseY.set(y * 0.15);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
          delay: (index % 2) * 0.15,
        },
      }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      className="group relative flex flex-col cursor-pointer select-none"
    >
      {/* Image frame with Overflow hidden to scale the parallax image inside */}
      <div
        className="w-full aspect-[16/10] bg-zinc-950 rounded-xs overflow-hidden relative border border-zinc-900/60"
        style={{
          boxShadow: hovered 
            ? `0 24px 60px -15px rgba(0, 0, 0, 0.61), 0 0 40px -10px ${project.color || "rgba(0,0,0,0)"}` 
            : "0 10px 30px -15px rgba(0, 0, 0, 0.4)",
          transition: "box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Glow board */}
        <div
          className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-60 group-hover:opacity-30 transition-opacity duration-500"
        />

        {/* Dynamic sliding parallax image */}
        <motion.img
          src={project.imageUrl}
          alt={`Cover still from the ${project.title} film — ${project.category}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-[112%] h-[112%] top-[-6%] left-[-6%] object-cover select-none filter scale-[1.02] group-hover:scale-[1.06] transition-transform duration-700 ease-out"
          style={{
            x: imageX,
            y: imageY,
          }}
        />

        {/* Floating Accent Capsule containing metadata */}
        <motion.div
          className="absolute right-6 bottom-6 z-20 pointer-events-none"
          style={{ x: buttonX, y: buttonY }}
        >
          <div className="flex items-center gap-2 bg-[#0A0A0A]/90 hover:bg-[#0A0A0A] backdrop-blur-md px-4 py-2 border border-zinc-800 rounded-full shadow-lg transition-colors duration-300">
            <Play className="w-3 h-3 fill-[#C5A880] text-[#C5A880]" />
            <span className="font-mono text-[9px] tracking-widest text-[#C5A880] uppercase">
              PLAY FILM
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </motion.div>
      </div>

      {/* Metadata Labels & Description */}
      <div className="mt-6 flex justify-between items-start w-full">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
            {project.category}
          </span>
          <h3 className="font-display font-medium text-xl sm:text-2xl text-zinc-200 tracking-tight group-hover:text-[#C5A880] transition-colors duration-300">
            {project.title}
          </h3>
        </div>
        
        <div className="flex flex-col items-end gap-1 font-mono text-[10px]">
          <span className="text-[#C5A880]/90 bg-[#C5A880]/10 px-2 py-0.5 border border-[#C5A880]/20 rounded-xs uppercase">
            {project.role}
          </span>
          <span className="text-zinc-600 font-medium">
            {project.year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
