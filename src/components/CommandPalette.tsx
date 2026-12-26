import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Github,
  Layers,
  MessageSquare,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onFilterCategory: (category: ProjectCategory) => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onOpenTwin: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  subtitle: string;
  group: 'Quick Actions' | 'Filter Projects' | 'Projects';
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  open,
  theme,
  onClose,
  onSelectProject,
  onFilterCategory,
  onToggleTheme,
  onCopyEmail,
  onOpenTwin,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const quick: PaletteAction[] = [
      {
        id: 'copy-email',
        label: 'Copy email address',
        subtitle: PROFILE.email,
        group: 'Quick Actions',
        icon: <Copy className="h-4 w-4 text-[var(--accent-cyan)]" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        subtitle: `Currently using ${theme} mode`,
        group: 'Quick Actions',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4 text-[var(--accent-violet)]" />
          ) : (
            <Moon className="h-4 w-4 text-[var(--accent-violet)]" />
          ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'open-twin',
        label: 'Ask AI Twin',
        subtitle: 'Open interactive portfolio assistant',
        group: 'Quick Actions',
        icon: <MessageSquare className="h-4 w-4 text-[var(--accent-cyan)]" />,
        run: () => {
          onClose();
          onOpenTwin();
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub profile',
        subtitle: PROFILE.githubHandle,
        group: 'Quick Actions',
        icon: <Github className="h-4 w-4 text-[var(--ink-muted)]" />,
        run: () => {
          onClose();
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    const filters: PaletteAction[] = CATEGORIES.map((cat) => ({
      id: `filter-${cat}`,
      label: cat === 'All' ? 'Show all projects' : `Filter: ${cat}`,
      subtitle: 'Jump to project vault',
      group: 'Filter Projects',
      icon: <Layers className="h-4 w-4 text-[var(--ink-muted)]" />,
      run: () => {
        onFilterCategory(cat);
        onClose();
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      label: p.title,
      subtitle: `${p.category} · ${p.subtitle}`,
      group: 'Projects',
      icon: <ArrowRight className="h-4 w-4 text-[var(--ink-subtle)]" />,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    return [...quick, ...filters, ...projectActions];
  }, [theme, onClose, onCopyEmail, onToggleTheme, onOpenTwin, onFilterCategory, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const groups: PaletteAction['group'][] = ['Quick Actions', 'Filter Projects', 'Projects'];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--ink-subtle)] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, filter category, or run an action..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--ink-subtle)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-[var(--ink-muted)]">
                  No matches found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((a) => a.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 pt-2 pb-1 text-xs font-medium text-[var(--ink-subtle)]">
                        {group}
                      </p>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.indexOf(item);
                        const active = globalIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={item.run}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--surface-muted)] text-[var(--ink)]'
                                : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]/60'
                            }`}
                          >
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-[var(--ink)]">
                                {item.label}
                              </p>
                              <p className="truncate text-xs text-[var(--ink-subtle)]">
                                {item.subtitle}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Subtle footer hint */}
            <div className="flex items-center justify-between border-t border-[var(--hairline)] px-4 py-2 text-xs text-[var(--ink-subtle)]">
              <span className="font-mono">↑↓ Navigate · Enter Select</span>
              <span className="font-mono">Esc Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
