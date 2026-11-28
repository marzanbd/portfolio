import React, { useState } from 'react';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenTerminal: () => void;
  onCopyText: (value: string, label: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTerminal,
  onCopyText,
}) => {
  const [hoverPaused, setHoverPaused] = useState(false);

  return (
    <section
      id="hero"
      data-loop
      onPointerEnter={() => setHoverPaused(true)}
      onPointerLeave={() => setHoverPaused(false)}
      className={`hero ${!hoverPaused ? 'is-running' : ''}`}
    >
      <div className="container">
        <div className="v-split-hero">
          {/* Left column: Flush-left animated name lockup aligned directly to column 1 */}
          <div className="flex flex-col items-start gap-6 min-w-0">
            <div className="space-y-5 w-full">
              <h1 className="v-headline">
                <span className="v-name-line">Md Abdullah</span>
                <span className="v-name-line v-name-line--second">Al Marzan</span>
              </h1>
              <div className="v-sweep-track" aria-hidden="true">
                <span className="v-sweep-beam" />
              </div>
            </div>

            <p className="lead text-ink-2">
              System integration, cloud DevOps, and full-stack software engineered in Khulna, Bangladesh.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects" className="v-btn">
                <span>Explore architecture</span>
                <GlassIcon name="arrow-right" className="w-4 h-4 text-accent-ink" />
              </a>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="v-btn v-btn--line"
              >
                <GlassIcon name="console" className="w-4 h-4 text-muted" />
                <span>System terminal</span>
              </button>
            </div>

            {/* Quiet direct links on open ground (preserving all Hero links & copy handler) */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 py-1.5 whitespace-nowrap"
              >
                <GlassIcon name="github" className="w-4 h-4 text-muted" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 py-1.5 whitespace-nowrap"
              >
                <GlassIcon name="linkedin" className="w-4 h-4 text-muted" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 py-1.5 whitespace-nowrap"
              >
                <GlassIcon name="whatsapp" className="w-4 h-4 text-muted" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onCopyText(PROFILE_DATA.email, 'Email Address')}
                className="v-link inline-flex items-center gap-2 min-h-[44px] py-2 bg-transparent border-0 cursor-pointer whitespace-nowrap"
                title="Copy email address"
              >
                <GlassIcon name="new-post" className="w-4 h-4 text-muted" />
                <span>Copy email</span>
              </button>

              <a
                href="#portrait"
                className="v-link inline-flex items-center gap-2 py-1.5 whitespace-nowrap text-muted"
              >
                <GlassIcon name="compass" className="w-4 h-4 text-muted" />
                <span>Profile</span>
              </a>
            </div>
          </div>

          {/* Right column: Marzan's real portrait in Vantage muted corner-tick frame */}
          <figure className="m-0 flex flex-col gap-3">
            <div
              className="v-portrait-slot ticks"
              data-slot="hero"
              data-alt="Portrait of Md Abdullah Al Marzan"
            >
              <img
                src={PROFILE_DATA.portraitUrl}
                alt="Md Abdullah Al Marzan"
                width={1024}
                height={1024}
                fetchPriority="high"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-sm text-muted">
              <span>Khulna, Bangladesh</span>
              <span className="num">
                22.65<span className="u">° N</span>, 89.78<span className="u">° E</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
