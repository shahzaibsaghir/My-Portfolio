import { useEffect, useState } from 'react';
import { Command, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
}

function getKarachiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export default function Navbar({
  soundEnabled,
  onToggleSound,
  onOpenCommandPalette,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [karachiTime, setKarachiTime] = useState<string>(() => getKarachiTime());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setKarachiTime(getKarachiTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--canvas)]/82 backdrop-blur-xl border-b border-[var(--hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Minimal wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] rounded-md"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Minimal Floating HUD Status Pill with Live Karachi Time (PKT) */}
        <div
          aria-label="Live availability and Karachi time"
          className="hidden md:flex items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/75 px-3.5 py-1.5 text-xs backdrop-blur-xl whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span>Available for Remote Work</span>
          </span>
          <span aria-hidden="true" className="text-[var(--ink-subtle)]">
            ·
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
            KHI {karachiTime} PKT
          </span>
        </div>

        {/* Zone 3: Sound toggle + Command Palette trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable subtle interface sounds'}
            title={soundEnabled ? 'Sound effects on' : 'Sound effects muted'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
              soundEnabled
                ? 'border-[var(--accent-cyan)]/60 bg-[var(--surface-muted)] text-[var(--accent-cyan)]'
                : 'border-[var(--hairline)] bg-[var(--surface)]/80 text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)]/85 px-3 py-2 text-xs font-medium text-[var(--ink)] backdrop-blur-md transition-all duration-150 hover:border-[var(--accent-cyan)]/60 hover:bg-[var(--surface-muted)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="font-mono text-[11px] text-[var(--ink-subtle)]">⌘K</kbd>
          </button>
        </div>
      </div>

      {/* Compact mobile live status line */}
      <div className="flex md:hidden items-center justify-center gap-2 border-t border-[var(--hairline)]/60 bg-[var(--canvas)]/70 px-4 py-1 text-[11px] text-[var(--ink-muted)] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>Available for Remote Work</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">{karachiTime} PKT</span>
      </div>
    </header>
  );
}
