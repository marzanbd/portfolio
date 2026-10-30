import React from 'react';
import { motion } from 'framer-motion';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenTerminal: () => void;
  onCopyText: (value: string, label: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTerminal,
  onCopyText,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-20 overflow-hidden border-b border-white/[0.06]"
    >
      {/* xAI / Vercel Monochrome Light Rays & Precision Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 cosmic-light-beam" />
      <div className="pointer-events-none absolute inset-0 cosmic-grid-overlay" />

      {/* Subtle SpaceX Orbital Horizon Curve in Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[420px] left-1/2 -translate-x-1/2 w-[1300px] h-[520px] rounded-[100%] border-b border-white/[0.07] bg-gradient-to-b from-transparent to-white/[0.02]"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top SpaceX / xAI Telemetry Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-md bg-[#09090D]/90 border border-white/[0.1] backdrop-blur-md mb-8 shadow-[0_0_30px_rgba(0,0,0,0.6)] max-w-full"
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
          </span>
          <span className="font-mono text-[9px] sm:text-[10.5px] font-light tracking-[0.12em] sm:tracking-[0.2em] text-[#D4D4D8] uppercase leading-relaxed">
            {PROFILE_DATA.badgeText}
          </span>
        </motion.div>

        {/* Anodized Metallic Name Headline (Balanced Vercel / xAI Scale) */}
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.0, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extralight text-2xl sm:text-5xl md:text-6xl lg:text-[4.25rem] tracking-[0.08em] sm:tracking-[0.13em] xai-metallic-text leading-[1.14] uppercase"
        >
          {PROFILE_DATA.fullName}
        </motion.h1>

        {/* Horizontal Precision Divider with Center Node */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          className="my-6 flex items-center justify-center gap-3 w-full max-w-md"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/40" />
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#71717A] uppercase">
            SYS // ARCH
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/40" />
        </motion.div>

        {/* Sub-Headline */}
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl font-display font-light text-base sm:text-xl md:text-2xl text-white/90 tracking-wide leading-relaxed"
        >
          {PROFILE_DATA.heroSubheadline}
        </motion.p>

        {/* Short 2-Line Engineering Intro */}
        <motion.p
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 max-w-2xl font-sans font-light text-xs sm:text-[14.5px] text-[#A1A1AA] leading-[1.75]"
        >
          {PROFILE_DATA.shortHeroIntro}
        </motion.p>

        {/* Tactical Vercel / SpaceX Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-white text-[#050507] font-mono font-medium text-xs tracking-[0.14em] uppercase transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]"
          >
            <span>Explore Architecture</span>
            <GlassIcon
              name="arrow-right"
              className="w-4 h-4 text-[#050507] transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-[#09090D]/90 hover:bg-white/[0.06] text-white border border-white/[0.14] hover:border-white/[0.35] font-mono font-light text-xs tracking-[0.14em] uppercase transition-all duration-300"
          >
            <GlassIcon name="console" className="w-4 h-4 text-white" />
            <span>System Terminal</span>
            <span className="text-[10px] text-[#71717A] group-hover:text-white/80 bg-white/[0.04] border border-white/10 rounded px-1.5 py-0.5">
              Ctrl+K
            </span>
          </button>
        </motion.div>

        {/* Structured Blueprint Social & Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 w-full max-w-3xl rounded-lg bg-[#09090D]/75 border border-white/[0.08] backdrop-blur-md p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono font-light text-[#A1A1AA]"
        >
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/[0.12] hover:text-white transition-all"
          >
            <GlassIcon name="github" className="w-3.5 h-3.5 text-white/85" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/[0.12] hover:text-white transition-all"
          >
            <GlassIcon name="linkedin" className="w-3.5 h-3.5 text-white/85" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE_DATA.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/[0.12] hover:text-white transition-all"
          >
            <GlassIcon name="whatsapp" className="w-3.5 h-3.5 text-white/85" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
            className="group flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/[0.12] hover:text-white transition-all"
            title="Click to copy email"
          >
            <GlassIcon name="new-post" className="w-3.5 h-3.5 text-white/85" />
            <span className="truncate">Copy Email</span>
            <GlassIcon name="copy" className="w-3 h-3 text-[#71717A] group-hover:text-white shrink-0" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Light Line Indicator */}
      <motion.a
        href="#portrait"
        aria-label="Scroll to Portrait Section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 1 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 group"
      >
        <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-[#52525B] group-hover:text-[#A1A1AA] transition-colors">
          SCROLL // 03
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 via-white/15 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [-40, 40] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-5 bg-white"
          />
        </div>
      </motion.a>
    </section>
  );
};
