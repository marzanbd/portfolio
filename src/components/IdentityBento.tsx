import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { GlassIcon } from './GlassIcon';
import { IDENTITY_BENTO } from '../data/portfolioData';

export const IdentityBento: React.FC = () => {
  return (
    <section id="identity" className="relative py-24 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#52525B] uppercase block mb-2">
              [ SECTION 04 // ENGINEERING IDENTITY &amp; CREDENTIALS ]
            </span>
            <h2 className="font-display font-extralight text-3xl sm:text-4xl tracking-[0.1em] uppercase text-white">
              Architecture Mindset &amp; Foundation
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] max-w-md font-light">
            Verified academic progression and industry certifications backing hands-on infrastructure and software engineering.
          </p>
        </motion.div>

        {/* 3 Animated Bento Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Engineering Mindset */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-9 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    {IDENTITY_BENTO.mindset.tag}
                  </span>
                  <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white">
                    <GlassIcon name="layers" className="w-6 h-6 text-white" />
                  </div>
                </div>

                <h3 className="font-display font-light text-2xl sm:text-3xl text-white tracking-wide mb-4">
                  {IDENTITY_BENTO.mindset.title}
                </h3>

                <p className="font-sans font-light text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {IDENTITY_BENTO.mindset.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4">
                {IDENTITY_BENTO.mindset.keyMetrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] block uppercase">
                      {metric.label}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-white font-light mt-1 block">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Academic Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-7 sm:p-9 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    {IDENTITY_BENTO.education.tag}
                  </span>
                  <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white">
                    <GlassIcon name="graduation-cap" className="w-6 h-6 text-white" />
                  </div>
                </div>

                <h3 className="font-display font-light text-xl sm:text-2xl text-white tracking-wide">
                  {IDENTITY_BENTO.education.degree}
                </h3>

                <p className="mt-2 font-sans font-normal text-sm text-white/85">
                  {IDENTITY_BENTO.education.institution}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] font-mono text-xs text-[#A1A1AA]">
                  <GlassIcon name="calendar" className="w-3.5 h-3.5 text-white" />
                  <span>
                    {IDENTITY_BENTO.education.period} • {IDENTITY_BENTO.education.status}
                  </span>
                </div>

                <p className="mt-5 font-sans font-light text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {IDENTITY_BENTO.education.focus}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono text-[11px] text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <GlassIcon name="marker" className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  KHULNA, BANGLADESH
                </span>
                <span>CST // SEM-04</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Verified Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-12"
          >
            <SpotlightCard className="p-7 sm:p-9">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                  {IDENTITY_BENTO.certifications.tag}
                </span>
                <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white">
                  <GlassIcon name="certificate" className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {IDENTITY_BENTO.certifications.items.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.22] p-5 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-0.5 rounded bg-white/[0.06] text-white">
                          {cert.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#A1A1AA]">
                          <GlassIcon name="security-checked" className="w-4 h-4 text-white" />
                          {cert.code}
                        </span>
                      </div>
                      <h4 className="font-display font-light text-lg sm:text-xl text-white mt-2">
                        {cert.title}
                      </h4>
                      <p className="font-sans font-light text-xs sm:text-sm text-[#A1A1AA] mt-2 leading-relaxed">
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
