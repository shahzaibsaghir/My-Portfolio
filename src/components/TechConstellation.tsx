import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  STACK_GROUPS,
  getProjectsByTech,
  ProjectItem,
} from '../data/portfolio';

interface TechConstellationProps {
  onSelectTechFilter: (tech: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export default function TechConstellation({
  onSelectTechFilter,
  onSelectProject,
}: TechConstellationProps) {
  const [activeTech, setActiveTech] = useState<string>('React');

  const activeProjects = getProjectsByTech(activeTech);
  const activeGroup = STACK_GROUPS.find((g) => g.nodes.some((n) => n.name === activeTech));
  const activeNote = activeGroup?.nodes.find((n) => n.name === activeTech)?.note ?? '';

  return (
    <section
      id="stack"
      className="border-b border-[var(--hairline)] py-20 md:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[var(--accent-violet)]">Tools &amp; Architecture</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            Tech Stack Constellation
          </h2>
          <p className="mt-3 text-base text-[var(--ink-muted)]">
            Core code, AI orchestration frameworks, automation &amp; data layers, and hosting
            platforms separated clearly. Hover a node to inspect matching projects.
          </p>
        </div>

        {/* Balanced 2x2 Grid for the 4 Distinct Categories */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/90 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                  {group.nodes.length}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{group.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.nodes.map((node) => {
                  const isActive = activeTech === node.name;
                  const count = getProjectsByTech(node.name).length;
                  return (
                    <motion.button
                      key={node.name}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onMouseEnter={() => setActiveTech(node.name)}
                      onFocus={() => setActiveTech(node.name)}
                      onClick={() => {
                        onSelectTechFilter(node.name);
                        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
                        isActive
                          ? 'border-[var(--accent-cyan)]/70 bg-[var(--surface-muted)] text-[var(--ink)]'
                          : 'border-[var(--hairline)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{node.name}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[var(--accent-cyan)]' : 'text-[var(--ink-subtle)]'
                        }`}
                      >
                        {count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Live Linked Projects Spotlight Strip */}
        <div className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/90 p-6 backdrop-blur-md">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-medium text-[var(--accent-cyan)]">
                  {activeTech}
                </span>
                {activeGroup && (
                  <>
                    <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                      ·
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-subtle)]">
                      {activeGroup.title}
                    </span>
                  </>
                )}
                <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                  ·
                </span>
                <span className="text-sm text-[var(--ink-muted)]">{activeNote}</span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-subtle)] tabular-nums">
                Used in {activeProjects.length}{' '}
                {activeProjects.length === 1 ? 'project' : 'projects'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectTechFilter(activeTech);
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-cyan)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Filter vault by {activeTech}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeProjects.slice(0, 4).map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group flex flex-col rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)]/60 p-3.5 text-left transition-colors hover:border-[var(--accent-cyan)]/50 cursor-pointer"
              >
                <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                  {project.category}
                </span>
                <span className="mt-1 font-display text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent-cyan)] transition-colors truncate">
                  {project.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
