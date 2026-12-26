import { useState } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (project.artworkVariant === 'photo' && project.image && !imgError) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#09090b] ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
    );
  }

  // Bespoke high-craft SVG/CSS architectural visuals for secondary project slots
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0f] ${className}`}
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
              [104, 150, 104, 150, 16],
              [120, 132, 120, 168, 36],
              [136, 118, 136, 182, 64],
              [152, 96, 152, 204, 108],
              [168, 112, 168, 188, 76],
              [184, 78, 184, 222, 144],
              [200, 62, 200, 238, 176],
              [216, 86, 216, 214, 128],
              [232, 108, 232, 192, 84],
              [248, 92, 248, 208, 116],
              [264, 122, 264, 178, 56],
              [280, 134, 280, 166, 32],
              [296, 144, 296, 156, 12],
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

      {project.artworkVariant === 'edu-os' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <rect x="44" y="42" width="312" height="216" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />
          <rect x="64" y="64" width="76" height="172" rx="8" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.22)" />
          <rect x="158" y="64" width="178" height="44" rx="8" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.22)" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect x="158" y={124 + row * 29} width="112" height="16" rx="4" fill="rgba(255,255,255,0.06)" />
              <rect
                x="284"
                y={124 + row * 29}
                width="52"
                height="16"
                rx="4"
                fill={row === 1 ? 'rgba(167,139,250,0.28)' : 'rgba(34,211,238,0.28)'}
              />
            </g>
          ))}
        </svg>
      )}

      {project.artworkVariant === 'visionstaff' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <rect x="112" y="54" width="176" height="192" rx="18" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
          {/* Scanner corners */}
          <path d="M138 92 V78 H152 M248 78 H262 V92 M138 208 V222 H152 M248 222 H262 V208" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="134" r="28" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.55)" strokeWidth="1.5" />
          <path d="M158 198 C164 170 236 170 242 198" fill="rgba(167,139,250,0.12)" stroke="rgba(167,139,250,0.5)" strokeWidth="1.5" />
          <line x1="126" y1="150" x2="274" y2="150" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.65" strokeDasharray="5 5" />
        </svg>
      )}

      {project.artworkVariant === 'orbitboard' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-7" aria-hidden="true">
          <g transform="skewY(-5) translate(0, 14)">
            {[0, 1, 2].map((col) => (
              <g key={col} transform={`translate(${44 + col * 108}, 48)`}>
                <rect
                  width="94"
                  height="184"
                  rx="10"
                  fill="rgba(255,255,255,0.03)"
                  stroke={col === 1 ? 'rgba(167,139,250,0.4)' : 'rgba(255,255,255,0.14)'}
                />
                <rect x="12" y="16" width="44" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
                <rect x="12" y="38" width="70" height="36" rx="6" fill={col === 1 ? 'rgba(167,139,250,0.22)' : 'rgba(255,255,255,0.07)'} />
                <rect x="12" y="84" width="70" height="36" rx="6" fill={col === 2 ? 'rgba(34,211,238,0.2)' : 'rgba(255,255,255,0.06)'} />
                {col !== 2 && (
                  <rect x="12" y="130" width="70" height="36" rx="6" fill="rgba(255,255,255,0.05)" />
                )}
              </g>
            ))}
          </g>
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

      {project.artworkVariant === 'fine-store' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <path
            d="M132 42 H268 V246 L252 234 L236 246 L220 234 L204 246 L188 234 L172 246 L156 234 L140 246 L132 238 Z"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          <line x1="154" y1="84" x2="246" y2="84" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
          {[112, 134, 156, 178].map((y, idx) => (
            <g key={y}>
              <line x1="154" y1={y} x2={212 - idx * 6} y2={y} stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
              <line x1="226" y1={y} x2="246" y2={y} stroke="rgba(167,139,250,0.55)" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          <line x1="154" y1="204" x2="246" y2="204" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      )}

      {project.artworkVariant === 'consulate-dubai' && (
        <svg viewBox="0 0 400 300" className="relative h-full w-full p-8" aria-hidden="true">
          <g fill="none" stroke="rgba(167,139,250,0.28)" strokeWidth="1.5">
            <rect x="64" y="64" width="272" height="172" rx="14" stroke="rgba(255,255,255,0.14)" />
            <circle cx="200" cy="150" r="64" stroke="rgba(34,211,238,0.34)" />
            <ellipse cx="200" cy="150" rx="28" ry="64" stroke="rgba(34,211,238,0.28)" />
            <line x1="136" y1="150" x2="264" y2="150" stroke="rgba(167,139,250,0.34)" />
            <line x1="146" y1="120" x2="254" y2="120" stroke="rgba(255,255,255,0.12)" />
            <line x1="146" y1="180" x2="254" y2="180" stroke="rgba(255,255,255,0.12)" />
          </g>
          <path d="M196 150 L204 146 L204 154 Z" fill="#22d3ee" opacity="0.9" />
        </svg>
      )}

      {/* Subtle architectural fallback overlay if a photo failed */}
      {project.artworkVariant === 'photo' && (
        <div className="relative z-10 px-6 text-center">
          <p className="font-mono text-xs text-zinc-400">{project.category}</p>
          <p className="mt-1 font-display text-2xl font-semibold text-white">{project.title}</p>
        </div>
      )}

      {/* Subtle bottom vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    </div>
  );
}
