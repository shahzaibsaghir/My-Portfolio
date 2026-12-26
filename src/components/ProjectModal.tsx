import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Lock,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem, groupProjectStack } from '../data/portfolio';
import ProjectArtwork from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onFilterByTech: (tech: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
  onFilterByTech,
}: ProjectModalProps) {
  const [expanded, setExpanded] = useState(false);

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIndex >= 0 ? PROJECTS[(currentIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!project) {
      setExpanded(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  const groupedStack = project ? groupProjectStack(project.stack) : [];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} window`}
        >
          {/* Frosted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/68 backdrop-blur-lg"
          />

          {/* Floating OS Window Frame */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-[max-width,max-height] duration-200 ${
              expanded ? 'max-w-6xl max-h-[94vh]' : 'max-w-4xl max-h-[88vh]'
            }`}
          >
            {/* OS Window Title Bar with functional traffic-light controls */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] bg-[var(--surface-muted)]/70 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close window"
                  title="Close (Esc)"
                  className="h-3 w-3 rounded-full bg-rose-500/85 transition-opacity hover:opacity-100 opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Minimize window"
                  title="Minimize"
                  className="h-3 w-3 rounded-full bg-amber-400/85 transition-opacity hover:opacity-100 opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                />
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-label={expanded ? 'Restore window size' : 'Expand window size'}
                  title={expanded ? 'Restore size' : 'Expand'}
                  className="h-3 w-3 rounded-full bg-emerald-400/85 transition-opacity hover:opacity-100 opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                />
              </div>

              <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--ink-muted)] truncate">
                <span className="font-mono text-[var(--accent-cyan)] tabular-nums">
                  {project.index}
                </span>
                <span aria-hidden="true">/</span>
                <span className="truncate font-medium text-[var(--ink)]">{project.title}</span>
                <span className="hidden sm:inline text-[var(--ink-subtle)]">·</span>
                <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-subtle)]">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-label={expanded ? 'Restore window' : 'Expand window'}
                  className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--ink-subtle)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
                >
                  {expanded ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--ink-subtle)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[#09090b]">
                <ProjectArtwork project={project} />
              </div>

              {/* Title & Verified Actions (no fake/profile-root repo buttons) */}
              <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-[var(--ink-subtle)]">
                    Role: {project.role} · {project.year}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--canvas)] transition-opacity hover:opacity-90 whitespace-nowrap"
                    >
                      <span>{project.liveLabel ?? 'Live Demo'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.repoStatus === 'public' && project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] whitespace-nowrap"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Public Repo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-muted)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
                      <Lock className="h-3.5 w-3.5 text-[var(--ink-subtle)]" aria-hidden="true" />
                      <span>Private Repo / Case Study</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Overview & Architecture */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--hairline)] pt-7 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    Overview
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.overview}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">
                    <span className="font-medium text-[var(--accent-cyan)]">Status: </span>
                    {project.outcome}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    Implementation Notes
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-8 border-t border-[var(--hairline)] pt-7">
                <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                  Key Capabilities
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grouped Tools & Architecture Section */}
              <div className="mt-8 border-t border-[var(--hairline)] pt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    Tools &amp; Architecture
                  </h3>
                  <span className="text-xs text-[var(--ink-subtle)]">
                    Select any item to filter the vault
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {groupedStack.map((group) => (
                    <div
                      key={group.id}
                      className="grid grid-cols-1 gap-2 sm:grid-cols-[190px_1fr] sm:items-center border-b border-[var(--hairline)]/60 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {group.title}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => {
                              onFilterByTech(tech);
                              onClose();
                              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-muted)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] cursor-pointer"
                          >
                            {tech}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-4 border-t border-[var(--hairline)] bg-[var(--surface-muted)]/55 px-5 py-3.5">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex min-w-0 items-center gap-2 text-left text-xs sm:text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{prevProject.title}</span>
                </button>
              )}

              <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-subtle)] shrink-0">
                ← / → switch · Esc close
              </span>

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex min-w-0 items-center gap-2 text-right text-xs sm:text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  <span className="truncate">{nextProject.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
