import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { GlassIcon, GlassIconName } from './GlassIcon';
import { EXPERTISE_PILLARS } from '../data/portfolioData';

const PILLAR_GLASS_ICONS: GlassIconName[] = ['server', 'cloud', 'code'];

export const ExpertisePillars: React.FC = () => {
  return (
    <section id="expertise" className="relative py-24 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#52525B] uppercase block mb-2">
              [ SECTION 05 // CORE EXPERTISE — THE 3 PILLARS ]
            </span>
            <h2 className="font-display font-extralight text-3xl sm:text-4xl tracking-[0.1em] uppercase text-white">
              Tri-Layer Engineering Stack
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] max-w-md font-light">
            Curated core capabilities across System Integration, Cloud DevOps &amp; Observability, and Full-Stack Application Engineering.
          </p>
        </motion.div>

        {/* 3 Cosmic Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EXPERTISE_PILLARS.map((pillar, index) => {
            const iconName = PILLAR_GLASS_ICONS[index] || 'server';
            const points = pillar.constellationPoints;
            const polylinePoints = points.map((p) => `${p[0]},${p[1]}`).join(' ');

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: index * 0.12 }}
                className="h-full"
              >
                <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
                  {/* Subtle Background Constellation SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute top-4 right-4 w-36 h-36 opacity-20 group-hover:opacity-45 transition-opacity duration-500"
                  >
                    <polyline
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                      points={polylinePoints}
                    />
                    {points.map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="1.6" fill="#FFFFFF" />
                    ))}
                  </svg>

                  <div>
                    {/* Top Pillar Meta with Iconify Solar Duotone Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[11px] tracking-[0.24em] text-[#A1A1AA] uppercase px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08]">
                        {pillar.number}
                      </span>
                      <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-white shadow-[0_0_25px_rgba(255,255,255,0.06)]">
                        <GlassIcon name={iconName} className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Pillar Title & Subtitle */}
                    <h3 className="font-display font-light text-2xl text-white tracking-wide mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                      {pillar.subtitle}
                    </p>

                    {/* Detailed Capability List */}
                    <div className="space-y-4 border-t border-white/[0.08] pt-5">
                      {pillar.items.map((item) => (
                        <div key={item.name} className="group/item">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/70 group-hover/item:bg-white transition-colors" />
                            <h4 className="font-sans font-normal text-sm text-white">
                              {item.name}
                            </h4>
                          </div>
                          <p className="font-sans font-light text-xs text-[#A1A1AA] pl-3.5 mt-1 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Telemetry Code */}
                  <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-[#52525B]">
                    <span>{pillar.metricsLabel}</span>
                    <span className="inline-flex items-center gap-1 text-white/70">
                      <GlassIcon name="checkmark" className="w-3.5 h-3.5 text-white" />
                      VERIFIED
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
