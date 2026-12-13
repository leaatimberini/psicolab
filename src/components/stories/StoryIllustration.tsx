'use client';

import React from 'react';
import type { StoryScene } from '@/types/academic';

const PALETTES: Record<
  StoryScene['character'],
  { bg1: string; bg2: string; shirt: string; accent: string; label: string }
> = {
  sofia: {
    bg1: '#1E293B',
    bg2: '#4C1D95',
    shirt: '#7C3AED',
    accent: '#2DD4BF',
    label: 'Sofía — Estudiante de 1.º año',
  },
  mateo: {
    bg1: '#14213D',
    bg2: '#1D4ED8',
    shirt: '#2563EB',
    accent: '#F59E0B',
    label: 'Mateo — Compañero de cursada',
  },
  valentina: {
    bg1: '#134E4A',
    bg2: '#0F766E',
    shirt: '#0D9488',
    accent: '#FDE68A',
    label: 'Valentina — Estratega conceptual',
  },
  profesora: {
    bg1: '#312E81',
    bg2: '#14213D',
    shirt: '#4338CA',
    accent: '#2DD4BF',
    label: 'Profesora guía (personaje ficticio)',
  },
  nino_madre: {
    bg1: '#064E3B',
    bg2: '#0F766E',
    shirt: '#10B981',
    accent: '#F59E0B',
    label: 'Escena de desarrollo cultural (gesto de señalar)',
  },
  cientificos: {
    bg1: '#500724',
    bg2: '#3B0764',
    shirt: '#DB2777',
    accent: '#38BDF8',
    label: 'Comunidad científica en debate',
  },
};

export function StoryIllustration({
  scene,
}: {
  scene: StoryScene;
}) {
  const p = PALETTES[scene.character];
  const isHappy = scene.emotion === 'entusiasmada' || scene.emotion === 'calma';
  const isSurprised = scene.emotion === 'sorprendida';

  return (
    <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#14213D]">
      <svg
        viewBox="0 0 640 240"
        className="w-full h-auto block"
        role="img"
        aria-label={`${p.label}. ${scene.visualHint}`}
      >
        <defs>
          <linearGradient id={`grad-${scene.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.bg1} />
            <stop offset="100%" stopColor={p.bg2} />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill={`url(#grad-${scene.id})`} />

        {/* Editorial geometric network backdrop */}
        <g stroke={p.accent} strokeOpacity="0.25" strokeWidth="2" fill="none">
          <circle cx="95" cy="60" r="38" />
          <circle cx="545" cy="70" r="52" />
          <line x1="95" y1="60" x2="210" y2="120" />
          <line x1="545" y1="70" x2="430" y2="135" />
          <line x1="210" y1="120" x2="430" y2="135" />
        </g>

        {/* Character Avatar Figure */}
        <g transform="translate(260, 38)">
          {/* Shoulders */}
          <path
            d="M 10 185 C 12 140, 108 140, 110 185 Z"
            fill={p.shirt}
          />
          {/* Neck */}
          <rect x="49" y="118" width="22" height="24" rx="8" fill="#F3C6A5" />
          {/* Head */}
          <circle cx="60" cy="84" r="42" fill="#F7D3B8" />
          {/* Hair editorial silhouette */}
          <path
            d="M 18 78 C 18 36, 102 36, 102 78 C 94 56, 26 56, 18 78 Z"
            fill="#1E1B4B"
          />
          {/* Eyes */}
          <circle cx="46" cy="84" r="4" fill="#14213D" />
          <circle cx="74" cy="84" r="4" fill="#14213D" />
          {/* Glasses for profesora or cientificos */}
          {(scene.character === 'profesora' || scene.character === 'cientificos') && (
            <g stroke="#2DD4BF" strokeWidth="2.5" fill="none">
              <circle cx="46" cy="84" r="11" />
              <circle cx="74" cy="84" r="11" />
              <line x1="57" y1="84" x2="63" y2="84" />
            </g>
          )}
          {/* Expression mouth */}
          {isHappy ? (
            <path d="M 48 100 Q 60 110 72 100" stroke="#14213D" strokeWidth="3" fill="none" strokeLinecap="round" />
          ) : isSurprised ? (
            <circle cx="60" cy="102" r="5" fill="#14213D" />
          ) : (
            <line x1="50" y1="102" x2="70" y2="100" stroke="#14213D" strokeWidth="3" strokeLinecap="round" />
          )}
        </g>

        {/* Concept pill badge */}
        <rect x="24" y="186" width="592" height="36" rx="12" fill="rgba(15, 23, 42, 0.72)" />
        <text
          x="40"
          y="209"
          fill="#F8FAFC"
          fontSize="13"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          {scene.setting}
        </text>
      </svg>
      <figcaption className="px-4 py-2 text-[11px] text-slate-300 bg-slate-950/70">
        {p.label} · {scene.visualHint}
      </figcaption>
    </figure>
  );
}
