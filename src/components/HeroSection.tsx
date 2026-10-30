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
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-20 overflow-hidden"
    >
      {/* xAI / Vercel Monochrome Light Rays & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 cosmic-light-beam" />
      <div className="pointer-events-none absolute inset-0 cosmic-grid-overlay" />

      {/* Ambient Top Horizon Hairline */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Cosmic Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-md mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs font-light tracking-[0.22em] text-[#A1A1AA] uppercase">
            {PROFILE_DATA.badgeText}
          </span>
        </motion.div>

        {/* Giant Thin Monochrome Name Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22, filter: 'blur(16px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extralight text-4xl sm:text-6xl md:text-7xl lg:text-[5.4rem] tracking-[0.1em] sm:tracking-[0.14em] text-white leading-[1.08] uppercase"
        >
          {PROFILE_DATA.fullName}
        </motion.h1>

        {/* Sub-Headline */}
        <motion.p
          initial={{ opacity: 0, y: 18, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-3xl font-display font-light text-lg sm:text-2xl md:text-[1.65rem] text-white/90 tracking-wide leading-relaxed"
        >
          {PROFILE_DATA.heroSubheadline}
        </motion.p>

        {/* Short 2-Line Engineering Intro */}
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-2xl font-sans font-light text-sm sm:text-base text-[#A1A1AA] leading-relaxed"
        >
          {PROFILE_DATA.shortHeroIntro}
        </motion.p>

        {/* Action Buttons (No Resume Download as requested) */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050507] font-sans font-medium text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_35px_rgba(255,255,255,0.28)]"
          >
            <span>Explore Architecture &amp; Work</span>
            <GlassIcon name="layers" className="w-4 h-4 text-[#050507]" />
          </a>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B0B0E]/90 hover:bg-white/[0.08] text-white border border-white/[0.15] hover:border-white/[0.38] font-mono font-light text-xs sm:text-sm tracking-wider uppercase transition-all duration-300"
          >
            <GlassIcon name="console" className="w-4 h-4 text-white" />
            <span>System Terminal</span>
            <span className="text-[10px] text-[#52525B] group-hover:text-[#A1A1AA] border border-white/10 rounded px-1.5 py-0.5">
              Ctrl+K
            </span>
          </button>
        </motion.div>

        {/* Direct Social & One-Click Connect Bar (Original GitHub, LinkedIn, WhatsApp, Mail icons preserved) */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs font-mono font-light text-[#A1A1AA]"
        >
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.05] hover:text-white transition-all"
          >
            <GlassIcon name="github" className="w-3.5 h-3.5 text-white/80" />
            <span>GitHub</span>
          </a>

          <span className="text-white/15 hidden sm:inline">|</span>

          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.05] hover:text-white transition-all"
          >
            <GlassIcon name="linkedin" className="w-3.5 h-3.5 text-white/80" />
            <span>LinkedIn</span>
          </a>

          <span className="text-white/15 hidden sm:inline">|</span>

          <a
            href={PROFILE_DATA.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.05] hover:text-white transition-all"
          >
            <GlassIcon name="whatsapp" className="w-3.5 h-3.5 text-white/80" />
            <span>WhatsApp ({PROFILE_DATA.phone})</span>
          </a>

          <span className="text-white/15 hidden sm:inline">|</span>

          <button
            type="button"
            onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.05] hover:text-white transition-all"
            title="Click to copy email"
          >
            <GlassIcon name="new-post" className="w-3.5 h-3.5 text-white/80" />
            <span>{PROFILE_DATA.email}</span>
            <GlassIcon name="copy" className="w-3.5 h-3.5 text-[#52525B] group-hover:text-white" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Light Line Indicator */}
      <motion.a
        href="#portrait"
        aria-label="Scroll to Portrait Section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#52525B] group-hover:text-[#A1A1AA] transition-colors">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 via-white/15 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [-48, 48] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-6 bg-white"
          />
        </div>
      </motion.a>
    </section>
  );
};
