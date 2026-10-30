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
    <section id="experience" className="relative py-24 sm:py-28 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#52525B] uppercase block mb-2">
              [ SECTION 06 // PROFESSIONAL EXPERIENCE TIMELINE ]
            </span>
            <h2 className="font-display font-extralight text-3xl sm:text-4xl tracking-[0.1em] uppercase text-white">
              Operational Track Record
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] max-w-md font-light">
            Production full-stack development, backend API engineering, and technical AI evaluation.
          </p>
        </motion.div>

        {/* Vertical Starlight Line Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-12 md:pl-0">
          {/* Background Muted Vertical Hairline */}
          <div className="absolute left-2 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px bg-white/[0.08]" />

          {/* Animated Glowing Starlight Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-2 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-2 w-px bg-gradient-to-b from-white via-white/80 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.9)]"
          />

          <div className="space-y-12">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Starlight Node Marker on Center Line */}
                  <div className="absolute -left-[19px] sm:-left-[35px] md:left-1/2 md:-translate-x-1/2 top-7 z-20 flex items-center justify-center w-4 h-4 rounded-full bg-[#050507] border border-white/60 shadow-[0_0_12px_rgba(255,255,255,0.8)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  {/* Card Column */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? 'md:pr-10' : 'md:pl-10'
                    }`}
                  >
                    <SpotlightCard className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10px] tracking-[0.22em] text-white/80 uppercase px-2.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08]">
                          {item.index} // {item.tag}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.07] font-mono text-xs text-white/90">
                          <GlassIcon
                            name={idx === 0 ? 'calendar' : 'clock'}
                            className="w-4 h-4 text-white"
                          />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      <h3 className="font-display font-light text-xl sm:text-2xl text-white tracking-wide">
                        {item.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-1.5 text-white/90">
                          <GlassIcon name="briefcase" className="w-4 h-4 text-white" />
                          <span>{item.company}</span>
                        </span>
                        <span className="text-white/25">•</span>
                        <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
                          <GlassIcon name="marker" className="w-4 h-4 text-white/85" />
                          <span>{item.location}</span>
                        </span>
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                        {item.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 font-sans font-light text-xs sm:text-sm text-[#A1A1AA] leading-relaxed"
                          >
                            <span className="mt-1.5 h-1 w-1 rounded-full bg-white shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] font-light text-[#A1A1AA] bg-white/[0.03] border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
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
