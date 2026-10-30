import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GlassIcon, GlassIconName } from './GlassIcon';
import { SELECTED_PROJECTS, PROFILE_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';

const PROJECT_GLASS_ICONS: GlassIconName[] = [
  'network',
  'activity',
  'code',
  'database',
];

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28 px-4 sm:px-6">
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
              [ SECTION 07 // SELECTED PROJECTS &amp; INFRASTRUCTURE LABS ]
            </span>
            <h2 className="font-display font-extralight text-3xl sm:text-4xl tracking-[0.1em] uppercase text-white">
              Directed System Architectures
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] max-w-md font-light">
            Interactive monochrome system topology blueprints across enterprise server labs, container telemetry, and full-stack platforms.
          </p>
        </motion.div>

        {/* 2x2 Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {SELECTED_PROJECTS.map((project, idx) => {
            const projIcon = PROJECT_GLASS_ICONS[idx] || 'network';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.85, delay: idx * 0.1 }}
              >
                <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    {/* Top Category Bar with Iconify Solar Duotone Icon */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white">
                          <GlassIcon name={projIcon} className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-white uppercase px-2.5 py-1 rounded bg-white/[0.06] border border-white/[0.1]">
                          {project.index}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                          // {project.category}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.12] border border-white/[0.08] hover:border-white/[0.28] font-mono text-[10px] text-[#A1A1AA] hover:text-white transition-all"
                        title="Inspect Architecture Blueprint"
                      >
                        <GlassIcon name="external-link" className="w-3.5 h-3.5" />
                        <span>Blueprint</span>
                      </button>
                    </div>

                    {/* Interactive Directed Monochrome Architecture Diagram */}
                    <div
                      onClick={() => setActiveProject(project)}
                      className="cursor-pointer mb-6"
                    >
                      <ArchitectureDiagram type={project.diagramType} />
                    </div>

                    {/* Project Title & Description */}
                    <h3 className="font-display font-light text-xl sm:text-2xl text-white tracking-wide mb-3">
                      {project.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    {/* Key Architectural Metrics */}
                    <div className="grid grid-cols-2 gap-3 py-3.5 border-y border-white/[0.08] mb-5">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <span className="font-mono text-[9px] tracking-[0.2em] text-[#52525B] uppercase block">
                            {m.label}
                          </span>
                          <span className="font-mono text-xs text-white font-light">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Stack Pills & Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] font-light text-[#A1A1AA] bg-white/[0.03] border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/80 hover:text-white underline underline-offset-4"
                      >
                        <span>Specs</span>
                        <GlassIcon name="external-link" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Deep Architecture Specification Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl bg-[#0B0B0E] border border-white/[0.18] shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#07070A]">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[#A1A1AA]">
                  <GlassIcon name="processor" className="w-4 h-4 text-white" />
                  <span>
                    {activeProject.index} // {activeProject.category} BLUEPRINT
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-6">
                <ArchitectureDiagram type={activeProject.diagramType} />

                <div>
                  <h3 className="font-display font-light text-2xl sm:text-3xl text-white">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 font-sans font-light text-sm text-[#A1A1AA] leading-relaxed">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/[0.08] pt-5">
                  <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-white">
                    System Implementation Breakdown
                  </h4>
                  {activeProject.architectureNotes.map((note, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 font-sans font-light text-xs sm:text-sm text-[#A1A1AA]"
                    >
                      <GlassIcon name="checkmark" className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-white/90 bg-white/[0.06] border border-white/[0.1] px-3 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={PROFILE_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#050507] font-mono text-xs font-medium hover:bg-white/90 transition-colors"
                  >
                    <GlassIcon name="github" className="w-4 h-4 text-[#050507]" />
                    <span>GitHub Profile</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
