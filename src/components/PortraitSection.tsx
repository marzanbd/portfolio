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

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.25, 0.88, 1]);
  const blurValue = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);

  return (
    <section
      id="portrait"
      ref={sectionRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 overflow-hidden border-b border-white/[0.06]"
    >
      {/* Progressive Top-Blur Veil Bridging Hero & Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-28 progressive-top-blur z-20"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header Bar (Vercel / SpaceX Blueprint Header) */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#71717A] uppercase mb-2">
              <span>[ 03 // OPERATOR TELEMETRY &amp; OPTICAL FEED ]</span>
            </div>
            <h2 className="font-display font-light text-2xl sm:text-3xl md:text-[2.1rem] tracking-[0.06em] uppercase xai-metallic-text">
              The Engineer Behind The Systems
            </h2>
          </div>
          <div className="font-mono text-[11px] text-[#71717A] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span>KHULNA NODE // 22.65° N, 89.78° E</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: SpaceX Tactical Monochrome Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              style={{ scale, opacity, filter }}
              className="group relative w-full max-w-[360px] aspect-[4/5] rounded-lg p-2 bg-[#09090D] border border-white/[0.12] hover:border-white/[0.28] transition-colors shadow-[0_0_60px_rgba(0,0,0,0.85)]"
            >
              {/* Aerospace 1px Corner Brackets */}
              <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-white/50" />
              <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t border-r border-white/50" />
              <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/50" />
              <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/50" />

              {/* Top Frame Telemetry Strip */}
              <div className="flex items-center justify-between px-2.5 py-1.5 mb-1.5 bg-white/[0.02] border-b border-white/[0.07] font-mono text-[9px] text-[#A1A1AA] tracking-widest uppercase">
                <span>OPTICAL // MONO_GRADE</span>
                <span>SCALE: 1:1</span>
              </div>

              {/* Inner Portrait Image Container */}
              <div className="relative w-full h-[calc(100%-2rem)] rounded overflow-hidden bg-[#060609]">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050507]/75 via-[#050507]/20 to-transparent z-10" />

                <img
                  src={PROFILE_DATA.portraitUrl}
                  alt={PROFILE_DATA.fullName}
                  className="w-full h-full object-cover object-top monochrome-portrait group-hover:scale-[1.02]"
                />

                {/* Bottom Dark Cosmic Vignette & Operator Status */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050507] via-[#050507]/90 to-transparent pt-12 pb-3 px-3.5 z-10">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA] border-t border-white/[0.12] pt-2">
                    <span>OP_ID // MARZAN-SYS-01</span>
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      NOMINAL
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Official Bio & Structured Engineering Specification Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#A1A1AA] uppercase tracking-[0.2em]">
              <GlassIcon name="compass" className="w-4 h-4 text-white" />
              <span>Operational Profile // System Verification</span>
            </div>

            <h3 className="font-display font-light text-xl sm:text-2xl md:text-3xl text-white tracking-wide leading-snug">
              Practical Infrastructure Engineering Meets Clean Full-Stack Execution.
            </h3>

            <p className="font-sans font-light text-xs sm:text-[14.5px] text-[#A1A1AA] leading-[1.8] border-l border-white/[0.18] pl-4">
              {PROFILE_DATA.officialBio}
            </p>

            {/* Vercel / SpaceX 1px Hairline Specification Matrix */}
            <div className="rounded-lg bg-[#09090D]/90 border border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] grid grid-cols-1 sm:grid-cols-3 overflow-hidden">
              <div className="p-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A] uppercase tracking-wider mb-1.5">
                  <span>01 // INFRA</span>
                  <GlassIcon name="processor" className="w-4 h-4 text-white/85" />
                </div>
                <p className="font-display font-light text-sm text-white">
                  Linux &amp; WinServer AD
                </p>
                <span className="font-mono text-[10px] text-[#71717A] mt-1 block">
                  DNS • DHCP • GPO • VLAN
                </span>
              </div>

              <div className="p-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A] uppercase tracking-wider mb-1.5">
                  <span>02 // DEVOPS</span>
                  <GlassIcon name="security-checked" className="w-4 h-4 text-white/85" />
                </div>
                <p className="font-display font-light text-sm text-white">
                  Docker, K8s &amp; AWS
                </p>
                <span className="font-mono text-[10px] text-[#71717A] mt-1 block">
                  Prometheus • Grafana • Zabbix
                </span>
              </div>

              <div className="p-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A] uppercase tracking-wider mb-1.5">
                  <span>03 // CODE</span>
                  <GlassIcon name="code" className="w-4 h-4 text-white/85" />
                </div>
                <p className="font-display font-light text-sm text-white">
                  Node.js, TS &amp; React
                </p>
                <span className="font-mono text-[10px] text-[#71717A] mt-1 block">
                  REST APIs • Firebase • DB
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
