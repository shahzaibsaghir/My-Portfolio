import { useState } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectArtworkProps {
  project: ProjectItem;
  mode?: 'card' | 'modal';
  className?: string;
}

export default function ProjectArtwork({
  project,
  mode = 'card',
  className = '',
}: ProjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (project.artworkVariant === 'photo' && project.image && !imgError) {
    if (mode === 'modal') {
      return (
        <div
          className={`relative w-full overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-[#09090b] ring-1 ring-inset ring-white/5 ${className}`}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="block w-full h-auto max-h-[70vh] object-contain mx-auto"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative h-full w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[#09090b] ring-1 ring-inset ring-white/10 ${className}`}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Custom architectural SVG visuals strictly for projects without attached screenshots
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--hairline)] bg-[#0b0b0f] ring-1 ring-inset ring-white/10 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            project.accent === 'cyan'
              ? 'radial-gradient(circle at 28% 25%, rgba(34,211,238,0.18), transparent 58%), radial-gradient(circle at 80% 80%, rgba(167,139,250,0.14), transparent 55%)'
              : 'radial-gradient(circle at 72% 24%, rgba(167,139,250,0.2), transparent 58%), radial-gradient(circle at 20% 82%, rgba(34,211,238,0.14), transparent 55%)',
        }}
      />

      {project.artworkVariant === 'sarah-voice' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <circle cx="200" cy="150" r="96" fill="none" stroke="rgba(34,211,238,0.16)" strokeWidth="1" />
          <circle cx="200" cy="150" r="68" fill="none" stroke="rgba(167,139,250,0.22)" strokeWidth="1" strokeDasharray="4 6" />
          <g strokeLinecap="round">
            {[
              [104, 150, 104, 150],
              [120, 132, 120, 168],
              [136, 118, 136, 182],
              [152, 96, 152, 204],
              [168, 112, 168, 188],
              [184, 78, 184, 222],
              [200, 62, 200, 238],
              [216, 86, 216, 214],
              [232, 108, 232, 192],
              [248, 92, 248, 208],
              [264, 122, 264, 178],
              [280, 134, 280, 166],
              [296, 144, 296, 156],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx % 2 === 0 ? '#22d3ee' : '#a78bfa'}
                strokeWidth="4"
                strokeOpacity={idx === 6 ? 1 : 0.72}
              />
            ))}
          </g>
        </svg>
      )}

      {project.artworkVariant === 'visionstaff' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <rect x="112" y="54" width="176" height="192" rx="18" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          <path d="M138 92 V78 H152 M248 78 H262 V92 M138 208 V222 H152 M248 222 H262 V208" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="134" r="28" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.55)" strokeWidth="1.5" />
          <path d="M158 198 C164 170 236 170 242 198" fill="rgba(167,139,250,0.12)" stroke="rgba(167,139,250,0.5)" strokeWidth="1.5" />
          <line x1="126" y1="150" x2="274" y2="150" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.65" strokeDasharray="5 5" />
        </svg>
      )}

      {project.artworkVariant === 'scopeguard' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <path
            d="M200 48 L292 86 V154 C292 206 250 242 200 258 C150 242 108 206 108 154 V86 Z"
            fill="rgba(34,211,238,0.06)"
            stroke="rgba(34,211,238,0.42)"
            strokeWidth="1.5"
          />
          <rect x="148" y="106" width="104" height="10" rx="5" fill="rgba(255,255,255,0.22)" />
          <rect x="148" y="130" width="84" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
          <rect x="148" y="154" width="96" height="10" rx="5" fill="rgba(167,139,250,0.45)" />
          <rect x="148" y="178" width="66" height="10" rx="5" fill="rgba(34,211,238,0.45)" />
        </svg>
      )}

      {project.artworkVariant === 'photo' && (
        <div className="relative z-10 px-6 text-center">
          <p className="font-mono text-xs text-zinc-400">{project.category}</p>
          <p className="mt-1 font-display text-2xl font-semibold text-white">{project.title}</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </div>
  );
}
