import React from 'react';
import { GlassIcon, GlassIconName } from './GlassIcon';
import { EXPERTISE_PILLARS } from '../data/portfolioData';

const PILLAR_GLASS_ICONS: GlassIconName[] = ['server', 'cloud', 'code'];

export const ExpertisePillars: React.FC = () => {
  return (
    <section
      id="expertise"
      className="section-band bg-paper border-t border-rule"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 columns: Sticky section head (below navbar height) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <h2 className="text-ink">Linux, AWS, and Node.js capabilities</h2>
            <p className="lead text-ink-2">
              Hands-on capabilities across bare-metal infrastructure, container observability, and full-stack software.
            </p>
          </div>

          {/* Right 8 columns: Ruled horizontal capability sections (replaces 3-column icon card grid) */}
          <div className="lg:col-span-8 divide-y divide-rule border-t border-b border-rule">
            {EXPERTISE_PILLARS.map((pillar, index) => {
              const iconName = PILLAR_GLASS_ICONS[index] || 'server';
              return (
                <div key={pillar.id} className="py-10 first:pt-8 last:pb-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <GlassIcon name={iconName} className="w-5 h-5 text-accent" />
                        <h3 className="text-ink">{pillar.title}</h3>
                      </div>
                      <p className="text-ink-2">{pillar.subtitle}</p>
                    </div>
                    <span className="num text-sm text-muted">
                      {pillar.items.length} areas
                    </span>
                  </div>

                  <dl className="m-0 divide-y divide-rule border-t border-rule">
                    {pillar.items.map((item) => (
                      <div
                        key={item.name}
                        className="pt-6 pb-3 flex flex-col gap-1.5"
                      >
                        <dt className="flex items-center gap-2.5">
                          <GlassIcon
                            name="checkmark"
                            className="w-4 h-4 text-accent shrink-0"
                          />
                          <h4 className="text-base text-ink font-normal m-0">
                            {item.name}
                          </h4>
                        </dt>
                        <dd className="m-0 pl-6 text-sm text-ink-2 leading-relaxed max-w-[65ch]">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
