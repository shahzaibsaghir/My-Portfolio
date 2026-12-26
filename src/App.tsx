/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import SpatialCanvas from './components/SpatialCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectVault from './components/ProjectVault';
import ProjectModal from './components/ProjectModal';
import TechConstellation from './components/TechConstellation';
import CommandPalette from './components/CommandPalette';
import AiTwinDrawer from './components/AiTwinDrawer';
import ContactTerminal from './components/ContactTerminal';
import OSDock, { DockSectionId } from './components/OSDock';
import { PROFILE, ProjectCategory, ProjectItem } from './data/portfolio';
import { sfx } from './utils/sound';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('shahzaib-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState<DockSectionId>('top');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeTechFilter, setActiveTechFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('shahzaib-theme', theme);
  }, [theme]);

  // Track active section for the floating OS Dock indicator
  useEffect(() => {
    const sectionIds: DockSectionId[] = ['top', 'work', 'stack', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id as DockSectionId;
          if (sectionIds.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -40% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => {
          const next = !prev;
          if (next) sfx.open(soundEnabled);
          else sfx.close(soundEnabled);
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) sfx.pop(true);
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    sfx.copy(soundEnabled);
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2400);
  }, [soundEnabled]);

  const handleToggleTheme = useCallback(() => {
    sfx.pop(soundEnabled);
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [soundEnabled]);

  const handleFilterByTech = useCallback(
    (tech: string) => {
      sfx.pop(soundEnabled);
      setActiveCategory('All');
      setActiveTechFilter(tech);
    },
    [soundEnabled]
  );

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      sfx.open(soundEnabled);
      setSelectedProject(project);
    },
    [soundEnabled]
  );

  const handleCloseProject = useCallback(() => {
    sfx.close(soundEnabled);
    setSelectedProject(null);
  }, [soundEnabled]);

  const handleCategoryChange = useCallback(
    (category: ProjectCategory) => {
      sfx.pop(soundEnabled);
      setActiveCategory(category);
    },
    [soundEnabled]
  );

  const handleDockNavigate = useCallback(
    (sectionId: DockSectionId) => {
      sfx.click(soundEnabled);
      setActiveSection(sectionId);
      setTwinOpen(false);
      setPaletteOpen(false);
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [soundEnabled]
  );

  const handleOpenCommandPalette = useCallback(() => {
    sfx.open(soundEnabled);
    setPaletteOpen(true);
  }, [soundEnabled]);

  const handleOpenTwin = useCallback(() => {
    sfx.open(soundEnabled);
    setPaletteOpen(false);
    setTwinOpen(true);
  }, [soundEnabled]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--canvas)] text-[var(--ink)] spatial-grid transition-colors duration-200">
        {/* Interactive constellation/particle canvas + wide cursor spotlight */}
        <SpatialCanvas theme={theme} />

        {/* Foreground OS content */}
        <div className="relative z-10">
          <Navbar
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onOpenCommandPalette={handleOpenCommandPalette}
          />

          <main>
            <Hero
              onOpenCommandPalette={handleOpenCommandPalette}
              onSelectProject={handleSelectProject}
              onCopyEmail={handleCopyEmail}
              onInteractSound={() => sfx.click(soundEnabled)}
            />

            <ProjectVault
              activeCategory={activeCategory}
              activeTechFilter={activeTechFilter}
              onCategoryChange={handleCategoryChange}
              onClearTechFilter={() => {
                sfx.click(soundEnabled);
                setActiveTechFilter(null);
              }}
              onSelectProject={handleSelectProject}
            />

            <TechConstellation
              onSelectTechFilter={handleFilterByTech}
              onSelectProject={handleSelectProject}
            />
          </main>

          <ContactTerminal
            copied={emailCopied}
            onCopyEmail={handleCopyEmail}
            onOpenCommandPalette={handleOpenCommandPalette}
            onCommandSound={() => sfx.click(soundEnabled)}
          />
        </div>

        {/* Floating macOS/Arc-style OS Dock */}
        <OSDock
          activeSection={activeSection}
          onNavigate={handleDockNavigate}
          onOpenTwin={handleOpenTwin}
          onOpenCommandPalette={handleOpenCommandPalette}
          twinOpen={twinOpen}
          paletteOpen={paletteOpen}
        />

        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
          onSelectProject={handleSelectProject}
          onFilterByTech={handleFilterByTech}
        />

        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => {
            sfx.close(soundEnabled);
            setPaletteOpen(false);
          }}
          onSelectProject={handleSelectProject}
          onFilterCategory={(cat) => {
            sfx.pop(soundEnabled);
            setActiveTechFilter(null);
            setActiveCategory(cat);
          }}
          onToggleTheme={handleToggleTheme}
          onCopyEmail={handleCopyEmail}
          onOpenTwin={handleOpenTwin}
        />

        <AiTwinDrawer
          open={twinOpen}
          onClose={() => {
            sfx.close(soundEnabled);
            setTwinOpen(false);
          }}
          onSelectProject={handleSelectProject}
        />

        {/* Copy Email Confirmation Toast (positioned cleanly above OS Dock) */}
        <AnimatePresence>
          {emailCopied && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 bottom-24 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--surface)]/95 px-4 py-2 text-xs sm:text-sm font-medium text-[var(--ink)] shadow-xl backdrop-blur-xl whitespace-nowrap"
            >
              <Check className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
              <span>Copied {PROFILE.email}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vercel Web Analytics */}
        <Analytics />
      </div>
    </MotionConfig>
  );
}
