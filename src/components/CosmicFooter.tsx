import React from 'react';
import { motion } from 'framer-motion';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

interface CosmicFooterProps {
  onCopyText: (value: string, label: string) => void;
  onOpenTerminal: () => void;
}

export const CosmicFooter: React.FC<CosmicFooterProps> = ({
  onCopyText,
  onOpenTerminal,
}) => {
  return (
    <footer
      id="contact"
      className="relative pt-28 pb-24 px-4 sm:px-6 overflow-hidden border-t border-white/[0.08]"
    >
      {/* Planet Horizon Glow & Curved Silver Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 planet-horizon-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 -translate-x-1/2 w-[140%] max-w-[1400px] h-72 rounded-[100%] border-t border-white/[0.22] bg-gradient-to-t from-white/[0.06] via-white/[0.02] to-transparent shadow-[0_-25px_90px_rgba(255,255,255,0.12)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] font-mono text-[10px] tracking-[0.26em] text-[#A1A1AA] uppercase mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          <span>SECTION 08 // DIRECT TRANSMISSION</span>
        </motion.div>

        {/* Main CTA in Thin Giant Font */}
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(14px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display font-extralight text-3xl sm:text-5xl md:text-6xl tracking-[0.08em] text-white uppercase leading-tight max-w-4xl"
        >
          READY TO COLLABORATE OR DISCUSS INFRASTRUCTURE &amp; CODE?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 font-sans font-light text-sm sm:text-base text-[#A1A1AA] max-w-xl"
        >
          Available for System Integration, Cloud &amp; DevOps Engineering, and Full-Stack Development opportunities globally and across Bangladesh.
        </motion.p>

        {/* One-Click Contact Buttons Grid (Original GitHub, LinkedIn, WhatsApp & Email icons preserved) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl"
        >
          {/* WhatsApp Direct Button */}
          <div className="group flex items-center rounded-2xl bg-white text-[#050507] p-1 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            <a
              href={PROFILE_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-between px-5 py-3.5 rounded-xl hover:bg-black/5 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <GlassIcon name="whatsapp" className="w-4 h-4 text-[#050507]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider block opacity-70">
                    Chat on WhatsApp
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-medium">
                    {PROFILE_DATA.phone}
                  </span>
                </div>
              </div>
              <GlassIcon name="external-link" className="w-4 h-4 text-[#050507]" />
            </a>
            <button
              type="button"
              onClick={() => onCopyText(PROFILE_DATA.phone, 'WhatsApp / Phone')}
              title="Copy Phone Number"
              className="p-3.5 rounded-xl hover:bg-black/10 transition-colors border-l border-black/10"
            >
              <GlassIcon name="copy" className="w-4 h-4 text-[#050507]" />
            </button>
          </div>

          {/* Email Direct + Quick Copy Button */}
          <div className="group flex items-center rounded-2xl bg-[#0B0B0E] border border-white/[0.15] hover:border-white/[0.35] text-white p-1 transition-colors">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="flex-1 flex items-center justify-between px-5 py-3.5 rounded-xl hover:bg-white/[0.04] transition-colors text-left overflow-hidden"
            >
              <div className="flex items-center gap-3 min-w-0">
                <GlassIcon name="new-post" className="w-4 h-4 text-white/80" />
                <div className="truncate">
                  <span className="font-mono text-[10px] uppercase tracking-wider block text-[#A1A1AA]">
                    Direct Email
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-light truncate block text-white">
                    {PROFILE_DATA.email}
                  </span>
                </div>
              </div>
              <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] shrink-0" />
            </a>
            <button
              type="button"
              onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
              title="Copy Email Address"
              className="p-3.5 rounded-xl hover:bg-white/[0.08] text-[#A1A1AA] hover:text-white transition-colors border-l border-white/[0.08]"
            >
              <GlassIcon name="copy" className="w-4 h-4" />
            </button>
          </div>

          {/* GitHub Profile Button */}
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-6 py-4 rounded-2xl bg-[#0B0B0E]/90 hover:bg-white/[0.06] border border-white/[0.1] hover:border-white/[0.3] transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <GlassIcon name="github" className="w-4 h-4 text-white/80" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider block text-[#52525B]">
                  GitHub Profile
                </span>
                <span className="font-mono text-xs sm:text-sm text-white font-light">
                  github.com/johnsmith68268-prog
                </span>
              </div>
            </div>
            <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] group-hover:text-white" />
          </a>

          {/* LinkedIn Profile Button */}
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-6 py-4 rounded-2xl bg-[#0B0B0E]/90 hover:bg-white/[0.06] border border-white/[0.1] hover:border-white/[0.3] transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <GlassIcon name="linkedin" className="w-4 h-4 text-white/80" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider block text-[#52525B]">
                  LinkedIn Network
                </span>
                <span className="font-mono text-xs sm:text-sm text-white font-light">
                  md-abdullah-al-marjan
                </span>
              </div>
            </div>
            <GlassIcon name="external-link" className="w-4 h-4 text-[#A1A1AA] group-hover:text-white" />
          </a>
        </motion.div>

        {/* Bottom Copyright & System Status Bar */}
        <div className="mt-20 pt-8 border-t border-white/[0.08] w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-light text-[#52525B]">
          <p>
            © 2026 Md Abdullah Al Marzan. Crafted in Monochrome Cosmic Architecture.
          </p>
          <div className="flex items-center gap-4">
            <span>{PROFILE_DATA.location}</span>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="group inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <GlassIcon name="console" className="w-4 h-4" />
              <span>Terminal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
