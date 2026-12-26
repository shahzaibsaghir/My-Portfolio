import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Command,
  Cpu,
  Home,
  LayoutGrid,
  MessageSquare,
  Terminal,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export type DockSectionId = 'top' | 'work' | 'stack' | 'contact';

interface OSDockProps {
  activeSection: DockSectionId;
  onNavigate: (sectionId: DockSectionId) => void;
  onOpenTwin: () => void;
  onOpenCommandPalette: () => void;
  twinOpen: boolean;
  paletteOpen: boolean;
}

interface DockItemDef {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
  dividerBefore?: boolean;
}

interface DockIconProps {
  item: DockItemDef;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}

function DockIcon({ item, mouseX }: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const rawScale = useTransform(distance, [-120, 0, 120], [1, 1.32, 1]);
  const scale = useSpring(rawScale, { mass: 0.14, stiffness: 260, damping: 18 });
  const rawY = useTransform(distance, [-120, 0, 120], [0, -7, 0]);
  const y = useSpring(rawY, { mass: 0.14, stiffness: 260, damping: 18 });

  const Icon = item.icon;

  return (
    <div className="flex items-center">
      {item.dividerBefore && (
        <span
          aria-hidden="true"
          className="mx-1 sm:mx-1.5 h-6 w-px bg-[var(--hairline-strong)] shrink-0"
        />
      )}
      <motion.button
        ref={ref}
        type="button"
        onClick={item.onClick}
        style={{ scale, y }}
        aria-label={item.label}
        className={`group relative flex flex-col items-center justify-center rounded-xl px-2.5 py-2 sm:px-3 sm:py-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
          item.isActive
            ? 'bg-[var(--surface-muted)] text-[var(--accent-cyan)]'
            : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]/70 hover:text-[var(--ink)]'
        }`}
      >
        {/* Crisp tooltip on hover (desktop) */}
        <span className="pointer-events-none absolute -top-9 hidden sm:inline-flex items-center rounded-md border border-[var(--hairline-strong)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] font-medium text-[var(--ink)] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 whitespace-nowrap">
          {item.label}
        </span>

        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
        <span className="mt-1 hidden sm:inline text-[10px] font-medium leading-none whitespace-nowrap">
          {item.shortLabel}
        </span>

        {/* Active indicator dot */}
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 h-1 w-1 rounded-full transition-all duration-200 ${
            item.isActive
              ? 'bg-[var(--accent-cyan)] opacity-100 shadow-[0_0_8px_rgba(34,211,238,0.9)]'
              : 'opacity-0'
          }`}
        />
      </motion.button>
    </div>
  );
}

export default function OSDock({
  activeSection,
  onNavigate,
  onOpenTwin,
  onOpenCommandPalette,
  twinOpen,
  paletteOpen,
}: OSDockProps) {
  const mouseX = useMotionValue(Infinity);

  const items: DockItemDef[] = [
    {
      id: 'home',
      label: 'Home',
      shortLabel: 'Home',
      icon: Home,
      isActive: activeSection === 'top' && !twinOpen && !paletteOpen,
      onClick: () => onNavigate('top'),
    },
    {
      id: 'vault',
      label: `Vault (${PROJECTS.length})`,
      shortLabel: `Vault`,
      icon: LayoutGrid,
      isActive: activeSection === 'work' && !twinOpen && !paletteOpen,
      onClick: () => onNavigate('work'),
    },
    {
      id: 'stack',
      label: 'Stack',
      shortLabel: 'Stack',
      icon: Cpu,
      isActive: activeSection === 'stack' && !twinOpen && !paletteOpen,
      onClick: () => onNavigate('stack'),
    },
    {
      id: 'terminal',
      label: 'Terminal',
      shortLabel: 'Terminal',
      icon: Terminal,
      isActive: activeSection === 'contact' && !twinOpen && !paletteOpen,
      onClick: () => onNavigate('contact'),
    },
    {
      id: 'twin',
      label: 'AI Twin',
      shortLabel: 'AI Twin',
      icon: MessageSquare,
      isActive: twinOpen,
      onClick: onOpenTwin,
      dividerBefore: true,
    },
    {
      id: 'cmd',
      label: 'Command (⌘K)',
      shortLabel: '⌘K',
      icon: Command,
      isActive: paletteOpen,
      onClick: onOpenCommandPalette,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
      <motion.nav
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="OS Navigation Dock"
        className="pointer-events-auto flex items-center gap-0.5 sm:gap-1 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/80 px-2 py-1.5 sm:px-2.5 sm:py-2 shadow-[0_12px_40px_rgba(0,0,0,0.38)] backdrop-blur-2xl"
      >
        {items.map((item) => (
          <DockIcon key={item.id} item={item} mouseX={mouseX} />
        ))}
      </motion.nav>
    </div>
  );
}
