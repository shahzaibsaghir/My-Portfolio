import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Command, Github, Mail } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';

interface HeroProps {
  onOpenCommandPalette: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onInteractSound?: () => void;
}

const BOOT_EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero({
  onOpenCommandPalette,
  onSelectProject,
  onCopyEmail,
  onInteractSound,
}: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Smooth 3D mouse-parallax values for the RelayOS showcase card
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const smoothPx = useSpring(rawPx, { stiffness: 180, damping: 24 });
  const smoothPy = useSpring(rawPy, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothPx, [-1, 1], [-7, 7]);
  const rotateX = useTransform(smoothPy, [-1, 1], [6, -6]);
  const imgX = useTransform(smoothPx, [-1, 1], [-12, 12]);
  const imgY = useTransform(smoothPy, [-1, 1], [-10, 10]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawPx.set(nx);
    rawPy.set(ny);
  };

  const handleStageLeave = () => {
    rawPx.set(0);
    rawPy.set(0);
  };

  const flagshipProject = PROJECTS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--hairline)]"
    >
      <div className="relative mx-auto max-w-[1200px] px-6 pt-12 pb-16 md:pt-18 md:pb-20">
        {/* Split-screen spatial hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Kinetic 1-second boot-up entrance */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: BOOT_EASE }}
              className="font-mono text-xs text-[var(--ink-muted)] mb-5"
            >
              Spatial AI Operating System · {PROFILE.location}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.1, ease: BOOT_EASE }}
              className="font-display text-[clamp(2.65rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-tight text-[var(--ink)]"
            >
              Shahzaib Saghir
            </motion.h1>

            {/* Animated cycling role tagline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: BOOT_EASE }}
              className="mt-4 h-9 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={PROFILE.roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: BOOT_EASE }}
                  className="font-mono text-base sm:text-lg font-medium text-[var(--accent-cyan)]"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: BOOT_EASE }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: BOOT_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                onClick={onInteractSound}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--canvas)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                <span>Open Vault</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)]/80 px-5 py-2.5 text-sm font-medium text-[var(--ink)] backdrop-blur-md transition-colors duration-150 hover:border-[var(--accent-cyan)]/60 hover:bg-[var(--surface-muted)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] cursor-pointer"
              >
                <Command className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
                <span>Command Palette</span>
              </button>
            </motion.div>

            {/* Quiet direct links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.58, ease: BOOT_EASE }}
              className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[var(--ink-muted)]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] rounded-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                ·
              </span>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] rounded-sm cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
              </button>
            </motion.div>
          </div>

          {/* Right column: 3D Mouse-Parallax Flagship RelayOS Card + Ambient Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: BOOT_EASE }}
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            style={{ perspective: 1100 }}
            className="relative lg:col-span-6"
          >
            {/* Gentle pulsing ambient glow ring around the flagship showcase */}
            <div
              aria-hidden="true"
              className="ambient-ring pointer-events-none absolute -inset-3 rounded-[22px] border border-[var(--accent-cyan)]/25 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.16),rgba(167,139,250,0.14)_52%,transparent_75%)] blur-xl"
            />
            <div
              aria-hidden="true"
              className="ambient-ring pointer-events-none absolute -inset-1.5 rounded-[20px] border border-[var(--accent-cyan)]/20"
            />

            <motion.button
              type="button"
              onClick={() => onSelectProject(flagshipProject)}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              aria-label={`Open ${flagshipProject.title} case study`}
              className="group relative flex h-full min-h-[300px] w-full sm:min-h-[360px] lg:min-h-[430px] flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[#09090b] text-left shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
            >
              <motion.div
                style={{ x: imgX, y: imgY, scale: 1.03 }}
                className="absolute inset-2.5 overflow-hidden rounded-xl border border-white/15 bg-[#09090b] ring-1 ring-inset ring-white/10"
              >
                {!imageFailed ? (
                  <img
                    src={PROFILE.heroImage}
                    alt="RelayOS Executive Command Center screenshot showing 9-agent B2B revenue dashboard"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.22),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(167,139,250,0.24),transparent_58%),#09090b]" />
                )}
              </motion.div>

              {/* Measured scrim keeping top of RelayOS screenshot crisp and unobstructed */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-transparent" />

              <div
                style={{ transform: 'translateZ(26px)' }}
                className="relative mt-auto flex w-full items-end justify-between gap-4 p-6"
              >
                <div>
                  <p className="font-mono text-xs text-cyan-300">
                    Featured Prototype · Live Demo · {flagshipProject.year}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">
                    {flagshipProject.title}
                  </p>
                  <p className="mt-1 text-sm text-zinc-300 max-w-sm">
                    {flagshipProject.subtitle}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-200 group-hover:border-cyan-400/80 group-hover:bg-cyan-400/25">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.68, ease: BOOT_EASE }}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--hairline)] pt-8 md:grid-cols-4 scroll-mt-24"
        >
          {PROFILE.highlights.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
