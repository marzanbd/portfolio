import React from 'react';
import { GlassIcon } from './GlassIcon';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="section-band bg-paper">
      <div className="container">
        {/* Split Head Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-14">
          <div className="lg:col-span-6">
            <h2 className="text-ink">Pran Sanctuary, MA Trading &amp; AI QA</h2>
          </div>
          <div className="lg:col-span-6">
            <p className="lead text-ink-2">
              Production full-stack development, backend API engineering, and technical AI systems evaluation.
            </p>
          </div>
        </div>

        {/* Vantage Scan-Log Ledger (full-width hairline rows, responsive stacked blocks on mobile) */}
        <div className="border-t border-rule divide-y divide-rule">
          {EXPERIENCE_TIMELINE.map((item, idx) => {
            const cleanPeriod = item.period.replace(/[—–]/g, ' to ');
            const isCurrent = idx === 0;

            return (
              <article
                key={item.id}
                className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
              >
                {/* Cols 1-4: Period, Organization & Location */}
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm">
                    <span className="num text-ink font-normal">{cleanPeriod}</span>
                    {isCurrent && (
                      <span className="text-xs text-accent font-normal">Current</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-base text-ink font-normal">
                    <GlassIcon name="briefcase" className="w-4 h-4 text-muted" />
                    <span>{item.company}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <GlassIcon name="marker" className="w-4 h-4 text-muted" />
                      <span>{item.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GlassIcon name="calendar" className="w-4 h-4 text-muted" />
                      <span className="num">Role {item.index}</span>
                    </span>
                  </div>
                </div>

                {/* Cols 5-9: Role Title & Highlights */}
                <div className="lg:col-span-5 space-y-4 min-w-0">
                  <h3 className="text-ink">{item.role}</h3>
                  <ul className="m-0 p-0 list-none space-y-2.5 text-sm text-ink-2 leading-relaxed">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="num text-muted shrink-0">0{bIdx + 1}</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cols 10-12: Stack Tags */}
                <div className="lg:col-span-3 flex flex-wrap gap-2 lg:justify-end">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-card bg-paper-2 border border-rule text-sm text-ink-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
