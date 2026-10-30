import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GlassIcon } from './GlassIcon';
import { SELECTED_PROJECTS, PROFILE_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-24 px-4 sm:px-6">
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
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#71717A] uppercase mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              <span>[ 07 // SELECTED PROJECTS &amp; INFRASTRUCTURE LABS ]</span>
            </div>
            <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl tracking-[0.06em] uppercase xai-metallic-text">
              Directed System Architectures
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#71717A] max-w-md font-light leading-relaxed">
            Interactive monochrome system topology blueprints across enterprise server labs, container telemetry, and full-stack platforms.
          </p>
        </motion.div>

        {/* 2x2 Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SELECTED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
            >
              <SpotlightCard className="p-0 h-full flex flex-col justify-between overflow-hidden">
                {/* Top Tactical Telemetry Header */}
                <div className="px-5 sm:px-6 py-3 bg-white/[0.02] border-b border-white/[0.07] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-white uppercase px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.1]">
                      SYS_{project.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                      // {project.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.09] hover:border-white/[0.28] font-mono text-[10px] tracking-wider uppercase text-[#A1A1AA] hover:text-white transition-all"
                    title="Inspect Architecture Blueprint"
                  >
                    <GlassIcon name="network" className="w-3.5 h-3.5 text-white/80" />
                    <span>Blueprint</span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Interactive Directed Monochrome Architecture Diagram */}
                    <div
                      onClick={() => setActiveProject(project)}
                      className="cursor-pointer mb-5"
                    >
                      <ArchitectureDiagram type={project.diagramType} />
                    </div>

                    {/* Project Title & Description */}
                    <h3 className="font-display font-normal text-lg sm:text-xl text-white tracking-wide mb-2.5">
                      {project.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    {/* Key Architectural Metrics Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] border border-white/[0.08] rounded-md bg-white/[0.015] mb-4">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="p-3">
                          <span className="font-mono text-[9px] tracking-[0.2em] text-[#71717A] uppercase block mb-0.5">
                            {m.label}
                          </span>
                          <span className="font-mono text-xs text-white font-light">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Technology Stack Badges & Specs Trigger */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] tracking-wider uppercase text-white/80 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] uppercase text-white/85 hover:text-white border-b border-white/30 hover:border-white pb-0.5 transition-colors"
                      >
                        <span>Inspect_Specs</span>
                        <GlassIcon name="external-link" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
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
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-lg bg-[#09090D] border border-white/[0.18] shadow-[0_0_90px_rgba(0,0,0,0.95)] overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#060609]">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                  <GlassIcon name="processor" className="w-4 h-4 text-white/90" />
                  <span>
                    SYS_{activeProject.index} // {activeProject.category} BLUEPRINT
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-1.5 rounded text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto space-y-5">
                <ArchitectureDiagram type={activeProject.diagramType} />

                <div>
                  <h3 className="font-display font-light text-xl sm:text-2xl text-white tracking-wide">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 font-sans font-light text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
                  <h4 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717A]">
                    System Implementation Breakdown
                  </h4>
                  <div className="divide-y divide-white/[0.06] border border-white/[0.07] rounded-md bg-white/[0.015] px-4">
                    {activeProject.architectureNotes.map((note, index) => (
                      <div
                        key={index}
                        className="py-2.5 flex items-start gap-2.5 font-sans font-light text-xs sm:text-[13px] text-[#A1A1AA]"
                      >
                        <GlassIcon
                          name="checkmark"
                          className="w-4 h-4 text-white/85 shrink-0 mt-0.5"
                        />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] tracking-wider uppercase text-white/90 bg-white/[0.05] border border-white/[0.1] px-2.5 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={PROFILE_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white text-[#050507] font-mono text-[11px] font-medium tracking-wider uppercase hover:bg-white/90 transition-colors"
                  >
                    <GlassIcon name="github" className="w-3.5 h-3.5 text-[#050507]" />
                    <span>GitHub Repository</span>
                    <GlassIcon name="external-link" className="w-3.5 h-3.5 text-[#050507]" />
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
