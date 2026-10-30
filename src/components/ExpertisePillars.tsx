import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { GlassIcon, GlassIconName } from './GlassIcon';
import { EXPERTISE_PILLARS } from '../data/portfolioData';

const PILLAR_GLASS_ICONS: GlassIconName[] = ['server', 'cloud', 'code'];

const PILLAR_TELEMETRY = [
  ['AD_DC: ACTIVE', 'VLAN: SEGMENTED', 'OS: LINUX/WIN'],
  ['DOCKER/K8S: READY', 'TSDB: PROMETHEUS', 'CLOUD: AWS'],
  ['RUNTIME: NODE.JS', 'TYPES: STRICT_TS', 'UI: REACT_18'],
];

export const ExpertisePillars: React.FC = () => {
  return (
    <section
      id="expertise"
      className="relative py-24 sm:py-28 px-4 sm:px-6 border-b border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-5"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#71717A] uppercase block mb-2">
              [ 05 // CORE EXPERTISE — THE 3 PILLARS ]
            </span>
            <h2 className="font-display font-light text-2xl sm:text-3xl md:text-[2.1rem] tracking-[0.06em] uppercase xai-metallic-text">
              Tri-Layer Engineering Stack
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#A1A1AA] max-w-md font-light leading-relaxed">
            Curated core capabilities across System Integration, Cloud DevOps &amp; Observability, and Full-Stack Application Engineering.
          </p>
        </motion.div>

        {/* 3 Cosmic Blueprint Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {EXPERTISE_PILLARS.map((pillar, index) => {
            const iconName = PILLAR_GLASS_ICONS[index] || 'server';
            const telemetryTags = PILLAR_TELEMETRY[index] || [];
            const points = pillar.constellationPoints;
            const polylinePoints = points.map((p) => `${p[0]},${p[1]}`).join(' ');

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full"
              >
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  {/* Subtle Background Constellation SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute top-3 right-3 w-28 h-28 opacity-15 group-hover:opacity-35 transition-opacity duration-500"
                  >
                    <polyline
                      fill="none"
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth="0.6"
                      strokeDasharray="2 2"
                      points={polylinePoints}
                    />
                    {points.map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="1.5" fill="#FFFFFF" />
                    ))}
                  </svg>

                  <div>
                    {/* Top Pillar Header Bar */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.07]">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-white uppercase px-2.5 py-1 rounded bg-white/[0.05] border border-white/[0.08]">
                        {pillar.number}
                      </span>
                      <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.1] text-white">
                        <GlassIcon name={iconName} className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    {/* Pillar Title & Subtitle */}
                    <h3 className="font-display font-light text-lg sm:text-xl text-white tracking-wide mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-[13.5px] text-[#A1A1AA] leading-relaxed mb-4">
                      {pillar.subtitle}
                    </p>

                    {/* Micro-Telemetry Status Strip */}
                    <div className="mb-5 flex flex-wrap gap-1.5 p-2 rounded bg-[#050507]/90 border border-white/[0.06]">
                      {telemetryTags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[9px] tracking-wider text-[#D4D4D8] bg-white/[0.03] px-2 py-0.5 rounded border border-white/[0.05]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Detailed Capability Specification Rows */}
                    <div className="divide-y divide-white/[0.06] border-t border-white/[0.07]">
                      {pillar.items.map((item, itemIdx) => (
                        <div key={item.name} className="py-3.5 group/item">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[9px] text-[#71717A]">
                                0{itemIdx + 1}
                              </span>
                              <h4 className="font-sans font-normal text-xs sm:text-[13.5px] text-white">
                                {item.name}
                              </h4>
                            </div>
                          </div>
                          <p className="font-sans font-light text-[11.5px] sm:text-xs text-[#A1A1AA] pl-5 mt-1 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Telemetry Code */}
                  <div className="mt-6 pt-3.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                    <span>{pillar.metricsLabel}</span>
                    <span className="inline-flex items-center gap-1 text-white/80">
                      <GlassIcon name="checkmark" className="w-3.5 h-3.5 text-white" />
                      NOMINAL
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
