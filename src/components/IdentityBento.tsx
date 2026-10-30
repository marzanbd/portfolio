import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { GlassIcon } from './GlassIcon';
import { IDENTITY_BENTO } from '../data/portfolioData';

export const IdentityBento: React.FC = () => {
  return (
    <section
      id="identity"
      className="relative py-24 sm:py-28 px-4 sm:px-6 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-5"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#71717A] uppercase block mb-2">
              [ 04 // ENGINEERING IDENTITY &amp; VERIFIED CREDENTIALS ]
            </span>
            <h2 className="font-display font-light text-2xl sm:text-3xl md:text-[2.1rem] tracking-[0.06em] uppercase xai-metallic-text">
              Architecture Mindset &amp; Foundation
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#A1A1AA] max-w-md font-light leading-relaxed">
            Verified academic progression and industry certifications backing hands-on infrastructure and software engineering.
          </p>
        </motion.div>

        {/* 3 Vercel / SpaceX Blueprint Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Engineering Mindset + Live Architecture Layer Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.07]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#A1A1AA] uppercase">
                    {IDENTITY_BENTO.mindset.tag}
                  </span>
                  <GlassIcon name="layers" className="w-5 h-5 text-white" />
                </div>

                <h3 className="font-display font-light text-xl sm:text-2xl text-white tracking-wide mb-3">
                  {IDENTITY_BENTO.mindset.title}
                </h3>

                <p className="font-sans font-light text-xs sm:text-[14px] text-[#A1A1AA] leading-[1.75]">
                  {IDENTITY_BENTO.mindset.description}
                </p>

                {/* Vercel-Style Live System Layer Telemetry Strip */}
                <div className="mt-6 rounded-md bg-[#050507]/90 border border-white/[0.07] p-3 font-mono text-[10px] space-y-2">
                  <div className="flex items-center justify-between text-[#71717A] border-b border-white/[0.05] pb-1.5">
                    <span>STACK_CONVERGENCE_MATRIX</span>
                    <span className="text-white/80">3 LAYERS ACTIVE</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-0.5">
                    <div className="flex items-center gap-2 bg-white/[0.02] px-2.5 py-1.5 rounded border border-white/[0.05]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span className="text-white/90 truncate">L1: SYS_INFRA</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.02] px-2.5 py-1.5 rounded border border-white/[0.05]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span className="text-white/90 truncate">L2: CLOUD_DEVOPS</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.02] px-2.5 py-1.5 rounded border border-white/[0.05]">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      <span className="text-white/90 truncate">L3: FULL_STACK</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {IDENTITY_BENTO.mindset.keyMetrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#71717A] block uppercase">
                      {metric.label}
                    </span>
                    <span className="font-mono text-xs text-white font-light mt-0.5 block">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Academic Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.07]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#A1A1AA] uppercase">
                    {IDENTITY_BENTO.education.tag}
                  </span>
                  <GlassIcon name="graduation-cap" className="w-5 h-5 text-white" />
                </div>

                <h3 className="font-display font-light text-lg sm:text-xl text-white tracking-wide leading-snug">
                  {IDENTITY_BENTO.education.degree}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-white/80">
                  {IDENTITY_BENTO.education.institution}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded bg-white/[0.04] border border-white/[0.1] font-mono text-[11px] text-[#D4D4D8]">
                  <GlassIcon name="calendar" className="w-3.5 h-3.5 text-white" />
                  <span>
                    {IDENTITY_BENTO.education.period} • {IDENTITY_BENTO.education.status}
                  </span>
                </div>

                <p className="mt-4 font-sans font-light text-xs sm:text-[13.5px] text-[#A1A1AA] leading-[1.7]">
                  {IDENTITY_BENTO.education.focus}
                </p>

                {/* Semester Telemetry Progress Indicator */}
                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="flex justify-between font-mono text-[10px] text-[#71717A] mb-1.5">
                    <span>CURRICULUM_PROGRESSION</span>
                    <span className="text-white">SEM 04 // ONGOING</span>
                  </div>
                  <div className="grid grid-cols-8 gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <div
                        key={sem}
                        className={`h-1.5 rounded-sm ${
                          sem <= 3
                            ? 'bg-white/80'
                            : sem === 4
                            ? 'bg-white animate-pulse'
                            : 'bg-white/[0.08]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                <span className="inline-flex items-center gap-1.5">
                  <GlassIcon name="marker" className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  KHULNA, BD
                </span>
                <span>DEPT // CST</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Verified Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="lg:col-span-12"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.07]">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#A1A1AA] uppercase">
                  {IDENTITY_BENTO.certifications.tag}
                </span>
                <GlassIcon name="certificate" className="w-5 h-5 text-white" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {IDENTITY_BENTO.certifications.items.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-md bg-[#050507]/80 border border-white/[0.08] hover:border-white/[0.22] p-5 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.06]">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-white">
                          ISSUER // {cert.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/90">
                          <GlassIcon name="security-checked" className="w-3.5 h-3.5 text-white" />
                          {cert.code}
                        </span>
                      </div>
                      <h4 className="font-display font-light text-base sm:text-lg text-white">
                        {cert.title}
                      </h4>
                      <p className="font-sans font-light text-xs sm:text-[13.5px] text-[#A1A1AA] mt-1.5 leading-relaxed">
                        {cert.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
