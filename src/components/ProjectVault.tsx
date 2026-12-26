import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import {
  CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import ProjectArtwork from './ProjectArtwork';

interface ProjectVaultProps {
  activeCategory: ProjectCategory;
  activeTechFilter: string | null;
  onCategoryChange: (category: ProjectCategory) => void;
  onClearTechFilter: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface TiltCardProps {
  project: ProjectItem;
  isWideBento: boolean;
  onSelect: (project: ProjectItem) => void;
}

function TiltProjectCard({ project, isWideBento, onSelect }: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 26 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 26 });
  const [hovered, setHovered] = useState(false);

  const surfaceGlow = useMotionTemplate`radial-gradient(380px circle at ${spotX}px ${spotY}px, rgba(34, 211, 238, 0.12), rgba(167, 139, 250, 0.06) 44%, transparent 72%)`;
  const borderGlow = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, rgba(34, 211, 238, 0.72), rgba(167, 139, 250, 0.45) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rawRotateY.set(((x - centerX) / centerX) * 4.2);
    rawRotateX.set(((centerY - y) / centerY) * 4.2);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 950 }}
      className={`h-full ${isWideBento ? 'lg:col-span-2' : 'lg:col-span-1'}`}
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[var(--hairline)] p-px text-left transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] cursor-pointer"
      >
        {/* Crisp 1px cursor-illuminated border highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
          style={{
            background: borderGlow,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Inner card surface */}
        <div
          className={`relative flex h-full w-full overflow-hidden rounded-[15px] bg-[var(--surface)]/95 backdrop-blur-md ${
            isWideBento ? 'flex-col md:flex-row' : 'flex-col'
          }`}
        >
          {/* Soft surface spotlight */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
            style={{
              background: surfaceGlow,
              opacity: hovered ? 1 : 0,
            }}
          />

          {/* Visual Frame with subtle rounded inset and crisp 1px inner border */}
          <div
            className={`relative shrink-0 bg-[var(--surface-muted)]/35 p-2.5 ${
              isWideBento
                ? 'md:w-[54%] border-b md:border-b-0 md:border-r border-[var(--hairline)] flex items-center'
                : 'w-full border-b border-[var(--hairline)]'
            }`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
              <ProjectArtwork project={project} mode="card" />

              {/* Quick-peek hover overlay */}
              <div className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-xl bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="font-mono text-[11px] text-zinc-200">
                  {project.category} · {project.year}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                  <span>Open System</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div
            className={`relative z-20 flex flex-1 flex-col ${
              isWideBento ? 'p-6 md:p-7 justify-center' : 'p-5'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
              <div className="flex items-center gap-2 min-w-0 truncate">
                <span className="font-mono tabular-nums">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>
              {project.liveUrl ? (
                <span className="font-mono text-[10px] text-[var(--accent-cyan)] shrink-0">
                  Live
                </span>
              ) : project.repoStatus === 'public' ? (
                <span className="font-mono text-[10px] text-[var(--accent-violet)] shrink-0">
                  Public Repo
                </span>
              ) : (
                <span className="font-mono text-[10px] text-[var(--ink-subtle)] shrink-0">
                  Case Study
                </span>
              )}
            </div>

            <h3
              className={`mt-2.5 font-display font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent-cyan)] transition-colors ${
                isWideBento ? 'text-2xl' : 'text-lg'
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] ${
                isWideBento ? 'line-clamp-4' : 'line-clamp-2'
              }`}
            >
              {isWideBento ? project.overview : project.summary}
            </p>

            <div className="mt-auto pt-5 flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[var(--ink-subtle)] truncate">
                {project.stack.slice(0, isWideBento ? 4 : 3).join(' · ')}
                {project.stack.length > (isWideBento ? 4 : 3)
                  ? ` · +${project.stack.length - (isWideBento ? 4 : 3)}`
                  : ''}
              </p>

              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--ink-muted)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-[var(--accent-cyan)]">
                <span className="hidden sm:inline">Inspect</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function ProjectVault({
  activeCategory,
  activeTechFilter,
  onCategoryChange,
  onClearTechFilter,
  onSelectProject,
}: ProjectVaultProps) {
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const categoryMatch = activeCategory === 'All' || project.category === activeCategory;
      const techMatch = !activeTechFilter || project.stack.includes(activeTechFilter);
      return categoryMatch && techMatch;
    });
  }, [activeCategory, activeTechFilter]);

  const useBentoLayout = activeCategory === 'All' && !activeTechFilter;

  return (
    <section
      id="work"
      className="border-b border-[var(--hairline)] py-20 md:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[var(--accent-cyan)]">Selected Systems</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
              Project Vault
            </h2>
            <p className="mt-3 text-base text-[var(--ink-muted)]">
              Twelve prototypes, MVPs, and web apps across AI workflows, dashboards, voice
              interfaces, and e-commerce. Click any card for tools, notes, and verified links.
            </p>
          </div>

          <p className="font-mono text-xs text-[var(--ink-subtle)] tabular-nums shrink-0">
            Showing {filteredProjects.length} of {PROJECTS.length} systems
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--hairline)] bg-[var(--surface)]/85 p-1 backdrop-blur-md"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
                    active
                      ? 'text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--ink)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {activeTechFilter && (
              <motion.button
                type="button"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                onClick={onClearTechFilter}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-cyan)]/40 bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                <span className="text-[var(--ink-muted)]">Stack:</span>
                <span className="font-mono text-[var(--accent-cyan)]">{activeTechFilter}</span>
                <X className="h-3.5 w-3.5 text-[var(--ink-subtle)]" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Asymmetrical Bento Grid (12 items balance neatly in 3 columns when wide slots are index 0, 5, 11) */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-12 text-center">
            <p className="text-sm text-[var(--ink-muted)]">
              No projects match this combination of category and technology.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onClearTechFilter();
              }}
              className="mt-4 inline-flex items-center rounded-lg bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--canvas)] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                // Balanced asymmetrical bento: RelayOS (row 1), Sarah (row 3), Consulate Dubai (row 5)
                // Total span: 2+1 (row 1), 1+1+1 (row 2), 1+2 (row 3), 1+1+1 (row 4), 1+2 (row 5) = 15 cells, zero gaps!
                const isWideBento = useBentoLayout && (idx === 0 || idx === 5 || idx === 11);
                return (
                  <TiltProjectCard
                    key={project.id}
                    project={project}
                    isWideBento={isWideBento}
                    onSelect={onSelectProject}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
