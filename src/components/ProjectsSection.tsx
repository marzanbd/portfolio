import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GlassIcon } from './GlassIcon';
import { SELECTED_PROJECTS, PROFILE_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';

const SHORT_LABELS: Record<string, string> = {
  'proj-01': 'Multi-OS Server Lab',
  'proj-02': 'Container Telemetry',
  'proj-03': 'Pran Sanctuary',
  'proj-04': 'MA Trading API',
};

export const ProjectsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(SELECTED_PROJECTS[0].id);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const currentProject =
    SELECTED_PROJECTS.find((p) => p.id === selectedId) || SELECTED_PROJECTS[0];

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = SELECTED_PROJECTS[(idx + 1) % SELECTED_PROJECTS.length];
      setSelectedId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        SELECTED_PROJECTS[
        (idx - 1 + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length
        ];
      setSelectedId(prev.id);
    }
  };

  return (
    <section
      id="projects"
      className="section-band bg-paper"
    >
      <div className="container">
        {/* Split Head Block: h2 on cols 1-6, lead on cols 7-12 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <h2 className="text-ink">Directed system architectures</h2>
          </div>
          <div className="lg:col-span-6">
            <p className="lead text-ink-2">
              Enterprise server labs, container telemetry pipelines, and production web platforms opened as inspectable system blueprints.
            </p>
          </div>
        </div>

        {/* Interactive Vantage Switcher Tabs (wrap on phones, balanced 2x2 on tablet portrait, single row on 1024px+) */}
        <div
          role="tablist"
          aria-label="Selected system architectures"
          className="flex flex-wrap sm:grid sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2 pb-4 border-b border-rule mb-10"
        >
          {SELECTED_PROJECTS.map((project, idx) => {
            const isSelected = project.id === currentProject.id;
            return (
              <button
                key={project.id}
                id={`tab-${project.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${project.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(project.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[44px] px-4 py-2 rounded-card text-sm whitespace-nowrap transition-colors cursor-pointer border ${isSelected
                  ? 'bg-paper-2 text-ink border-accent font-normal'
                  : 'bg-transparent text-ink-2 border-rule hover:bg-paper-2 hover:text-ink font-light'
                  }`}
              >
                <span className="num text-muted mr-2">0{idx + 1}</span>
                <span>{SHORT_LABELS[project.id] || project.title}</span>
              </button>
            );
          })}
        </div>

        {/* Opened Case Study Panel (7-col blueprint + 5-col engineering breakdown) */}
        <div
          id={`panel-${currentProject.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentProject.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          <div className="lg:col-span-7 min-w-0">
            <div className="ticks p-4 sm:p-6 bg-paper-2 rounded-card">
              <div
                onClick={() => setActiveProject(currentProject)}
                className="cursor-pointer"
              >
                <ArchitectureDiagram type={currentProject.diagramType} />
              </div>

              <div className="mt-4 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                <dl className="flex flex-wrap items-center gap-x-8 gap-y-2 m-0">
                  {currentProject.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-xs text-muted">{m.label.toLowerCase()}</dt>
                      <dd className="text-sm text-ink font-normal m-0 mt-0.5">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => setActiveProject(currentProject)}
                  className="v-btn v-btn--line v-btn--compact"
                  title="Inspect architecture blueprint"
                >
                  <GlassIcon name="network" className="w-4 h-4 text-muted" />
                  <span>Inspect blueprint</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <div>
              <h3 className="text-ink mb-3">{currentProject.title}</h3>
              <p className="text-ink-2 leading-relaxed">{currentProject.summary}</p>
            </div>

            <ol className="m-0 p-0 list-none divide-y divide-rule border-t border-b border-rule">
              {currentProject.architectureNotes.map((note, idx) => (
                <li key={idx} className="py-3.5 flex items-start gap-3 text-sm text-ink-2">
                  <span className="num text-muted shrink-0 pt-0.5">0{idx + 1}</span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
              {currentProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-pill bg-paper-2 text-sm text-ink-2"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v-link inline-flex items-center gap-2 text-sm py-2 whitespace-nowrap"
              >
                <GlassIcon name="github" className="w-4 h-4 text-muted" />
                <span>View source on GitHub</span>
                <GlassIcon name="external-link" className="w-4 h-4 text-muted" />
              </a>
            </div>
          </div>
        </div>

        {/* All 4 Systems Index Rows (untruncated mobile-friendly hairline ledger) */}
        <div className="mt-16 pt-2 border-t border-rule">
          <ul className="m-0 p-0 list-none divide-y divide-rule">
            {SELECTED_PROJECTS.map((project, idx) => {
              const isCurrent = project.id === currentProject.id;
              return (
                <li
                  key={project.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center"
                >
                  <div className="md:col-span-6 flex items-baseline gap-4 min-w-0">
                    <span
                      className={`num text-sm shrink-0 ${isCurrent ? 'text-accent' : 'text-muted'
                        }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg text-ink font-normal leading-snug m-0">
                      {project.title}
                    </h3>
                  </div>

                  <div className="md:col-span-4 text-sm text-muted">
                    {project.technologies.slice(0, 4).join(', ')}
                  </div>

                  <div className="md:col-span-2 flex items-center md:justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="v-link inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm bg-transparent border-0 cursor-pointer whitespace-nowrap"
                    >
                      <span>Blueprint</span>
                      <GlassIcon name="external-link" className="w-4 h-4 text-muted" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Architecture Specification Modal (solid Vantage surface, zero glass blur) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-modal bg-paper/90 grid place-items-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[86dvh] overflow-y-auto rounded-card bg-paper-2 border border-rule-2"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-rule">
              <div className="flex items-center gap-2.5 text-sm text-ink-2">
                <GlassIcon name="processor" className="w-4 h-4 text-accent" />
                <span>{activeProject.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close blueprint dialog"
                className="inline-flex items-center justify-center w-11 h-11 rounded-pill text-ink-2 hover:text-ink hover:bg-paper-3 transition-colors cursor-pointer border-0 bg-transparent"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <ArchitectureDiagram type={activeProject.diagramType} />

              <div>
                <h3 id="modal-project-title" className="text-ink mb-2">
                  {activeProject.title}
                </h3>
                <p className="text-ink-2 leading-relaxed">{activeProject.summary}</p>
              </div>

              <div className="pt-4 border-t border-rule">
                <h4 className="text-base font-normal text-ink mb-3">
                  System implementation breakdown
                </h4>
                <ul className="m-0 p-0 list-none divide-y divide-rule border-t border-b border-rule">
                  {activeProject.architectureNotes.map((note, index) => (
                    <li
                      key={index}
                      className="py-3 flex items-start gap-3 text-sm text-ink-2"
                    >
                      <GlassIcon
                        name="checkmark"
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-pill bg-paper-3 text-sm text-ink-2"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v-btn v-btn--line v-btn--compact"
                >
                  <GlassIcon name="github" className="w-4 h-4 text-ink-2" />
                  <span>GitHub repository</span>
                  <GlassIcon name="external-link" className="w-4 h-4 text-ink-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
