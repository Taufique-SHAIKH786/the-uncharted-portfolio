import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { ProjectItem } from '../../types/portfolio';

/**
 * Monochrome-to-Colour Exhibition Frame:
 * Harmonizes colourful real screenshots with the black-and-white obsidian universe at rest,
 * smoothly blooming into full authentic colour on hover or when colour mode is toggled.
 */
const ProjectVisualStage: React.FC<{
  project: ProjectItem;
  forceColor: boolean;
  onInspect: () => void;
}> = ({ project, forceColor, onInspect }) => {
  const filterClass = forceColor
    ? 'grayscale-0 contrast-100 brightness-100'
    : 'grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100';

  if (project.imageFrame === 'phone') {
    return (
      <div className="relative h-[420px] rounded-sm bg-[#060709] border border-[#C7CCD2]/15 overflow-hidden flex items-center justify-center p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,241,234,0.1)_0%,transparent_65%)]"
        />
        {/* Sleek Obsidian Phone Bezel */}
        <div className="relative h-full aspect-[9/19] rounded-[24px] p-1.5 bg-gradient-to-b from-[#343942] via-[#16191f] to-[#0b0d10] shadow-[0_30px_70px_rgba(0,0,0,0.95)] border border-[#C7CCD2]/25 overflow-hidden transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            className={`w-full h-full object-cover object-top rounded-[18px] transition-all duration-700 ease-out ${filterClass}`}
          />
        </div>

        <button
          type="button"
          onClick={onInspect}
          aria-label={`Inspect ${project.title} screenshot`}
          className="absolute bottom-4 right-4 px-3 py-1.5 rounded-sm bg-[#08090B]/85 border border-[#C7CCD2]/25 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors inline-flex items-center gap-1.5"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Expand</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-[420px] rounded-sm bg-[#060709] border border-[#C7CCD2]/15 overflow-hidden flex items-center justify-center">
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        loading="lazy"
        className={`w-full h-full ${
          project.imageFrame === 'dashboard' ? 'object-contain p-3 bg-[#06090e]' : 'object-cover'
        } transition-all duration-700 ease-out group-hover:scale-[1.03] ${filterClass}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#08090B]/70 via-transparent to-transparent opacity-80 group-hover:opacity-25 transition-opacity duration-500"
      />
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${project.title} screenshot`}
        className="absolute bottom-4 right-4 px-3 py-1.5 rounded-sm bg-[#08090B]/85 border border-[#C7CCD2]/25 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors inline-flex items-center gap-1.5"
      >
        <Maximize2 className="w-3.5 h-3.5" />
        <span>Expand</span>
      </button>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showOriginalColor, setShowOriginalColor] = useState(false);

  return (
    <section id="projects" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              Selected Works
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2">
              The Creation.
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-[#C7CCD2]/80 max-w-md sm:text-right">
              Real academic and technical systems. Hover any exhibition visual to reveal its original colour, or toggle colour across all builds.
            </p>
            <button
              type="button"
              onClick={() => setShowOriginalColor((v) => !v)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-sm border font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-colors ${
                showOriginalColor
                  ? 'bg-[#F4F1EA] text-[#08090B] border-[#F4F1EA] font-semibold'
                  : 'border-[#C7CCD2]/25 text-[#C7CCD2] hover:border-white hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showOriginalColor ? 'Original Colour Active' : 'Monochrome Harmony'}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Exhibition Showcases (Not Generic Small Cards) */}
        <div className="flex flex-col gap-10">
          {PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="group obsidian-glass obsidian-glass-hover rounded-sm p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Exhibition Visual */}
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ProjectVisualStage
                    project={project}
                    forceColor={showOriginalColor}
                    onInspect={() => setSelectedProject(project)}
                  />
                </div>

                {/* Detailed Technical & Role Narrative */}
                <div
                  className={`lg:col-span-6 flex flex-col gap-5 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                      Exhibition {project.code} • {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-sm bg-white/[0.06] border border-[#C7CCD2]/20 font-mono-tech text-[10px] tracking-[0.16em] text-[#F4F1EA] uppercase">
                      {project.roleType}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-3xl sm:text-5xl text-chrome font-semibold">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E95A0] mt-1">{project.fullTitle}</p>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C7CCD2]/75 uppercase mt-2">
                      {project.status}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 text-sm text-[#C7CCD2] leading-relaxed">
                    <p>
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E95A0] uppercase block mb-0.5">
                        Problem
                      </span>
                      {project.problemStatement}
                    </p>
                    <p>
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E95A0] uppercase block mb-0.5">
                        What It Does
                      </span>
                      {project.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-[#08090B]/75 border border-[#C7CCD2]/15">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F4F1EA] uppercase block mb-1">
                      My Actual Contribution
                    </span>
                    <p className="text-xs sm:text-sm text-[#C7CCD2] leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-sm bg-white/[0.04] border border-[#C7CCD2]/15 font-mono-tech text-[10px] text-[#C7CCD2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.disclaimer && (
                    <p className="text-[11px] text-[#8E95A0] italic">{project.disclaimer}</p>
                  )}

                  <div className="pt-3 border-t border-[#C7CCD2]/15 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/25 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Colour Lightbox & Technical Breakdown Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#040506]/92 backdrop-blur-xl flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="obsidian-glass rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 flex flex-col gap-6 border-[#F4F1EA]/30"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#C7CCD2]/15 pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase">
                    {selectedProject.roleType} • {selectedProject.status}
                  </span>
                  <h3
                    id="project-detail-title"
                    className="font-editorial text-3xl sm:text-4xl text-chrome font-semibold mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-[#C7CCD2]/80 mt-1">{selectedProject.fullTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project breakdown"
                  className="w-9 h-9 rounded-sm border border-[#C7CCD2]/25 flex items-center justify-center text-[#C7CCD2] hover:border-white hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Full Authentic Colour Preview */}
              <div className="rounded-sm bg-[#060709] border border-[#C7CCD2]/15 p-4 flex items-center justify-center max-h-[420px] overflow-hidden">
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  className="max-h-[380px] w-auto object-contain rounded-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#C7CCD2]">
                <div className="flex flex-col gap-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                    Key Technical Components
                  </span>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.keyComponents.map((comp) => (
                      <li key={comp} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C7CCD2] mt-2 shrink-0" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                    Context &amp; Collaboration
                  </span>
                  {selectedProject.contextNote && (
                    <p className="text-xs sm:text-sm leading-relaxed text-[#F4F1EA]/90">
                      {selectedProject.contextNote}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                  {selectedProject.disclaimer && (
                    <p className="text-xs text-[#8E95A0] italic pt-2 border-t border-[#C7CCD2]/10">
                      {selectedProject.disclaimer}
                    </p>
                  )}
                </div>
              </div>

              {selectedProject.githubUrl && (
                <div className="pt-4 border-t border-[#C7CCD2]/15 flex justify-end">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Open GitHub Repository</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
