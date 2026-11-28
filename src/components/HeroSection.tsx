import React from 'react';
import { GlassIcon } from './GlassIcon';
import { OrbitalPointCloud } from './OrbitalPointCloud';
import { StarfieldCanvas } from './StarfieldCanvas';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenTerminal: () => void;
  onCopyText: (value: string, label: string) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTerminal,
  onCopyText,
  motionPaused,
  onToggleMotion,
}) => {
  const isRunning = !motionPaused;

  return (
    <section
      id="hero"
      data-loop
      className={`hero relative overflow-x-clip ${isRunning ? 'is-running' : ''}`}
    >
      <StarfieldCanvas running={isRunning} />

      <div className="container relative z-base">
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

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto">
              <a href="#projects" className="v-btn w-full sm:w-auto">
                <span>Explore architecture</span>
                <GlassIcon name="arrow-right" className="w-4 h-4 text-accent-ink" />
              </a>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="v-btn v-btn--line w-full sm:w-auto"
              >
                <GlassIcon name="console" className="w-4 h-4 text-muted" />
                <span>System terminal</span>
              </button>
            </div>

            {/* Quiet direct links on open ground (consistent 44px touch targets, single row on tablet landscape & desktop) */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 min-h-[44px] py-2 whitespace-nowrap"
              >
                <GlassIcon name="github" className="w-4 h-4 text-muted" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 min-h-[44px] py-2 whitespace-nowrap"
              >
                <GlassIcon name="linkedin" className="w-4 h-4 text-muted" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 min-h-[44px] py-2 whitespace-nowrap"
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
                className="v-link inline-flex items-center gap-2 min-h-[44px] py-2 whitespace-nowrap text-muted"
              >
                <GlassIcon name="compass" className="w-4 h-4 text-muted" />
                <span>Profile</span>
              </a>
            </div>
          </div>

          {/* Right column: 3D orbital systems point-cloud scan (shown on tablet & desktop; hidden on phones) */}
          <figure className="hidden md:flex m-0 flex-col gap-3 min-w-0">
            <div className="v-orbit-stage ticks">
              <OrbitalPointCloud running={isRunning} />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-sm text-muted">
              <span className="truncate">Three-layer systems scan</span>
              <button
                type="button"
                onClick={onToggleMotion}
                aria-pressed={motionPaused}
                className="v-link inline-flex items-center gap-1.5 min-h-[44px] px-1 bg-transparent border-0 cursor-pointer whitespace-nowrap shrink-0 text-sm"
              >
                <span>{motionPaused ? 'Resume motion' : 'Pause motion'}</span>
              </button>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
