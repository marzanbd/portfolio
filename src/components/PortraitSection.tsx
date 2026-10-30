import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

export const PortraitSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'center 48%'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.25, 0.85, 1]);
  const blurValue = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);

  return (
    <section
      id="portrait"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Progressive Top-Blur Veil Bridging Hero & Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-32 progressive-top-blur z-20"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="font-mono text-[11px] tracking-[0.28em] text-[#52525B] uppercase mb-2">
            [ SECTION 03 // OPERATOR TELEMETRY &amp; PORTRAIT ]
          </span>
          <h2 className="font-display font-extralight text-2xl sm:text-4xl tracking-[0.12em] uppercase text-white">
            The Engineer Behind The Systems
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left / Center Column: Progressive Blur-to-Clear Monochrome Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              style={{ scale, opacity, filter }}
              className="group relative w-full max-w-[380px] aspect-[4/5] rounded-2xl p-2 bg-gradient-to-b from-white/[0.14] via-white/[0.04] to-white/[0.1] border border-white/[0.12] shadow-[0_0_80px_rgba(255,255,255,0.06)]"
            >
              {/* Subtle Orbital Ring SVG Behind Frame */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] opacity-30 animate-[spin_60s_linear_infinite]"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.75"
                  strokeDasharray="4 10"
                />
                <circle cx="200" cy="10" r="3" fill="#FFFFFF" />
              </svg>

              {/* Corner Crosshair Markers */}
              <span className="pointer-events-none absolute -top-2 -left-2 font-mono text-xs text-white/40">
                +
              </span>
              <span className="pointer-events-none absolute -top-2 -right-2 font-mono text-xs text-white/40">
                +
              </span>
              <span className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-white/40">
                +
              </span>
              <span className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-white/40">
                +
              </span>

              {/* Inner Portrait Frame */}
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#08080C]">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050507]/80 via-[#050507]/25 to-transparent z-10" />

                <img
                  src={PROFILE_DATA.portraitUrl}
                  alt={PROFILE_DATA.fullName}
                  className="w-full h-full object-cover object-top monochrome-portrait group-hover:scale-[1.03]"
                />

                {/* Bottom Dark Cosmic Vignette & Coordinate HUD */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-transparent pt-14 pb-4 px-4 z-10">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA] border-t border-white/[0.12] pt-2.5">
                    <span>ID // MARZAN-SYS-01</span>
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      ACTIVE
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Coordinate Telemetry Readout Below Portrait */}
            <div className="mt-5 text-center">
              <p className="font-mono text-[11px] sm:text-xs font-light tracking-[0.16em] text-[#A1A1AA] inline-flex items-center gap-2">
                <GlassIcon name="marker" className="w-4 h-4 text-white" />
                <span>{PROFILE_DATA.coordinates}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Official Bio & System Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#A1A1AA] uppercase tracking-widest">
              <GlassIcon name="compass" className="w-4 h-4 text-white" />
              <span>Operational Profile // Verification</span>
            </div>

            <h3 className="font-display font-light text-2xl sm:text-3xl md:text-4xl text-white tracking-wide leading-snug">
              Practical Infrastructure Engineering Meets Clean Full-Stack Execution.
            </h3>

            <p className="font-sans font-light text-sm sm:text-base md:text-lg text-[#A1A1AA] leading-relaxed border-l border-white/[0.15] pl-5">
              {PROFILE_DATA.officialBio}
            </p>

            {/* 3 Telemetry Status Pills with Iconify Solar Duotone Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="group rounded-xl bg-[#0B0B0E]/90 border border-white/[0.08] hover:border-white/[0.22] p-4 transition-colors">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA] uppercase tracking-widest mb-2">
                  <GlassIcon name="processor" className="w-4 h-4 text-white" />
                  <span>Infrastructure</span>
                </div>
                <p className="font-display font-light text-sm text-white">
                  Linux &amp; Windows Server AD
                </p>
              </div>

              <div className="group rounded-xl bg-[#0B0B0E]/90 border border-white/[0.08] hover:border-white/[0.22] p-4 transition-colors">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA] uppercase tracking-widest mb-2">
                  <GlassIcon name="security-checked" className="w-4 h-4 text-white" />
                  <span>Cloud &amp; Telemetry</span>
                </div>
                <p className="font-display font-light text-sm text-white">
                  Docker, K8s, AWS &amp; Grafana
                </p>
              </div>

              <div className="group rounded-xl bg-[#0B0B0E]/90 border border-white/[0.08] hover:border-white/[0.22] p-4 transition-colors">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA] uppercase tracking-widest mb-2">
                  <GlassIcon name="code" className="w-4 h-4 text-white" />
                  <span>Application Stack</span>
                </div>
                <p className="font-display font-light text-sm text-white">
                  Node.js, TypeScript &amp; React
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
