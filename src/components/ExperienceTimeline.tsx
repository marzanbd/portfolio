import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { GlassIcon } from './GlassIcon';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 30%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-5"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#71717A] uppercase mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              <span>[ 06 // PROFESSIONAL EXPERIENCE TIMELINE ]</span>
            </div>
            <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl tracking-[0.06em] uppercase xai-metallic-text">
              Operational Track Record
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#71717A] max-w-md font-light leading-relaxed">
            Production full-stack engineering, backend API architecture, and technical AI systems evaluation.
          </p>
        </motion.div>

        {/* SpaceX Flight-Log Style Vertical Starlight Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10 md:pl-0">
          {/* Background Muted Vertical Hairline */}
          <div className="absolute left-2 sm:left-3.5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px bg-white/[0.08]" />

          {/* Animated Glowing Starlight Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-2 sm:left-3.5 md:left-1/2 md:-translate-x-1/2 top-2 w-px bg-gradient-to-b from-white via-white/85 to-transparent shadow-[0_0_14px_rgba(255,255,255,0.85)]"
          />

          <div className="space-y-10">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.75, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Precision Diamond Target Node on Center Line */}
                  <div className="absolute -left-[22px] sm:-left-[33px] md:left-1/2 md:-translate-x-1/2 top-6 z-20 flex items-center justify-center w-3.5 h-3.5 rotate-45 bg-[#050507] border border-white/75 shadow-[0_0_12px_rgba(255,255,255,0.75)]">
                    <span className="w-1 h-1 bg-white" />
                  </div>

                  {/* Horizontal Telemetry Connector Tick (Desktop) */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block absolute top-[30px] w-10 h-px bg-white/[0.16] ${
                      isEven ? 'right-1/2 mr-[7px]' : 'left-1/2 ml-[7px]'
                    }`}
                  />

                  {/* Card Column */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? 'md:pr-10' : 'md:pl-10'
                    }`}
                  >
                    <SpotlightCard className="p-0 overflow-hidden">
                      {/* Top Mission Log Header Strip */}
                      <div className="px-5 sm:px-6 py-3 bg-white/[0.02] border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                          <span className="font-mono text-[10px] tracking-[0.2em] text-white/90 uppercase">
                            LOG_{item.index} // {item.tag}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.09] font-mono text-[11px] text-white/90">
                          <GlassIcon name="calendar" className="w-3.5 h-3.5 text-white/85" />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 sm:p-6">
                        <h3 className="font-display font-normal text-lg sm:text-xl text-white tracking-wide">
                          {item.role}
                        </h3>

                        {/* Company & Location Coordinates Pill */}
                        <div className="mt-2.5 inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded bg-white/[0.025] border border-white/[0.07] text-[11px] font-mono text-[#A1A1AA]">
                          <span className="inline-flex items-center gap-1.5 text-white/90">
                            <GlassIcon name="briefcase" className="w-3.5 h-3.5 text-white/85" />
                            <span>{item.company}</span>
                          </span>
                          <span className="text-white/25">//</span>
                          <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
                            <GlassIcon name="marker" className="w-3.5 h-3.5 text-white/80" />
                            <span>{item.location}</span>
                          </span>
                        </div>

                        {/* Numbered Specification Rows */}
                        <div className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.07]">
                          {item.highlights.map((bullet, bIdx) => (
                            <div
                              key={bIdx}
                              className="py-2.5 flex items-start gap-3 font-sans font-light text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed"
                            >
                              <span className="font-mono text-[10px] text-[#52525B] mt-0.5 shrink-0">
                                0{bIdx + 1}
                              </span>
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>

                        {/* Stack Badges */}
                        <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[10px] tracking-wider uppercase text-white/80 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
