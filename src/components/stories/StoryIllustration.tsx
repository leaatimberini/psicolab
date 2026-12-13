'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { StoryScene } from '@/types/academic';

const PALETTES: Record<
  StoryScene['character'],
  { bg1: string; bg2: string; shirt: string; hair: string; accent: string; label: string }
> = {
  sofia: {
    bg1: '#1E293B',
    bg2: '#4C1D95',
    shirt: '#7C3AED',
    hair: '#31102F',
    accent: '#2DD4BF',
    label: 'Sofía — Estudiante de 1.º año',
  },
  mateo: {
    bg1: '#14213D',
    bg2: '#1D4ED8',
    shirt: '#2563EB',
    hair: '#1E1B4B',
    accent: '#F59E0B',
    label: 'Mateo — Compañero de cursada',
  },
  valentina: {
    bg1: '#134E4A',
    bg2: '#0F766E',
    shirt: '#0D9488',
    hair: '#451A03',
    accent: '#FDE68A',
    label: 'Valentina — Estratega conceptual',
  },
  profesora: {
    bg1: '#312E81',
    bg2: '#14213D',
    shirt: '#4338CA',
    hair: '#334155',
    accent: '#2DD4BF',
    label: 'Profesora guía (personaje ficticio)',
  },
  nino_madre: {
    bg1: '#064E3B',
    bg2: '#0F766E',
    shirt: '#10B981',
    hair: '#27272A',
    accent: '#F59E0B',
    label: 'Escena de desarrollo cultural (gesto de señalar)',
  },
  cientificos: {
    bg1: '#500724',
    bg2: '#3B0764',
    shirt: '#DB2777',
    hair: '#1E1B4B',
    accent: '#38BDF8',
    label: 'Comunidad científica en debate',
  },
};

function CharacterAvatar({
  character,
  emotion,
  x = 260,
  y = 32,
  scale = 1,
}: {
  character: StoryScene['character'];
  emotion: StoryScene['emotion'];
  x?: number;
  y?: number;
  scale?: number;
}) {
  const p = PALETTES[character];
  const isHappy = emotion === 'entusiasmada' || emotion === 'calma';
  const isSurprised = emotion === 'sorprendida';
  const isConfused = emotion === 'confundido';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M 10 175 C 12 132, 108 132, 110 175 Z" fill={p.shirt} />
      <rect x="49" y="114" width="22" height="22" rx="8" fill="#F3C6A5" />
      <circle cx="60" cy="82" r="40" fill="#F7D3B8" />
      {/* Distinct hair silhouette per character */}
      {character === 'sofia' && (
        <path
          d="M 18 82 C 16 34, 104 34, 102 82 C 102 104, 94 114, 90 118 L 86 76 C 72 56, 48 56, 34 76 L 30 118 C 26 114, 18 104, 18 82 Z"
          fill={p.hair}
        />
      )}
      {character === 'mateo' && (
        <path
          d="M 20 74 C 22 36, 98 34, 100 72 C 88 56, 42 54, 20 74 Z"
          fill={p.hair}
        />
      )}
      {character === 'valentina' && (
        <>
          <circle cx="94" cy="52" r="14" fill={p.hair} />
          <path
            d="M 20 76 C 20 36, 100 36, 100 76 C 88 54, 32 54, 20 76 Z"
            fill={p.hair}
          />
        </>
      )}
      {character === 'profesora' && (
        <path
          d="M 18 80 C 18 34, 102 34, 102 80 C 90 56, 30 56, 18 80 Z"
          fill={p.hair}
        />
      )}
      {(character === 'nino_madre' || character === 'cientificos') && (
        <path
          d="M 20 76 C 20 38, 100 38, 100 76 C 88 54, 32 54, 20 76 Z"
          fill={p.hair}
        />
      )}

      {/* Eyes & Eyebrows */}
      <circle cx="46" cy="82" r="3.8" fill="#14213D" />
      <circle cx="74" cy="82" r="3.8" fill="#14213D" />
      {isConfused && (
        <>
          <line x1="38" y1="71" x2="52" y2="74" stroke="#14213D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="68" y1="74" x2="82" y2="70" stroke="#14213D" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {character === 'profesora' && (
        <g stroke="#2DD4BF" strokeWidth="2.4" fill="none">
          <rect x="35" y="73" width="21" height="16" rx="5" />
          <rect x="64" y="73" width="21" height="16" rx="5" />
          <line x1="56" y1="81" x2="64" y2="81" />
        </g>
      )}
      {/* Mouth */}
      {isHappy ? (
        <path d="M 48 98 Q 60 108 72 98" stroke="#14213D" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : isSurprised ? (
        <circle cx="60" cy="100" r="5" fill="#14213D" />
      ) : isConfused ? (
        <path d="M 48 101 Q 54 96 60 101 T 72 101" stroke="#14213D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      ) : (
        <line x1="50" y1="100" x2="70" y2="98" stroke="#14213D" strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
  );
}

export function StoryIllustration({ scene }: { scene: StoryScene }) {
  const prefersReduced = useReducedMotion();
  const p = PALETTES[scene.character];

  const renderSpecializedScene = () => {
    // 1. NINO_MADRE (Story 4: Gesto de señalar)
    if (scene.character === 'nino_madre') {
      const isStep1 = scene.id === 'h4-s1';
      const isStep2 = scene.id === 'h4-s2';
      const isStep3 = scene.id === 'h4-s3';

      return (
        <g>
          {/* Table & wooden block */}
          <rect x="430" y="138" width="160" height="10" rx="5" fill="#92400E" />
          <rect x="450" y="148" width="10" height="36" fill="#78350F" />
          <rect x="560" y="148" width="10" height="36" fill="#78350F" />
          <motion.rect
            x="512"
            y="108"
            width="30"
            height="30"
            rx="5"
            fill="#F59E0B"
            stroke="#FEF3C7"
            strokeWidth="2"
            animate={
              prefersReduced
                ? undefined
                : isStep2
                ? { x: [512, 470, 512] }
                : { y: [108, 104, 108] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Infant figure on the left */}
          <g transform="translate(86, 86)">
            <path d="M 10 96 C 12 66, 68 66, 70 96 Z" fill="#34D399" />
            <circle cx="40" cy="46" r="24" fill="#F7D3B8" />
            <path d="M 18 42 C 22 22, 58 22, 62 42 C 50 32, 30 32, 18 42 Z" fill="#27272A" />
            <circle cx="48" cy="45" r="2.8" fill="#14213D" />
            {/* Reaching / Pointing arm */}
            <motion.path
              d={isStep3 ? 'M 62 72 L 128 54' : 'M 62 74 L 136 62'}
              stroke="#F7D3B8"
              strokeWidth="9"
              strokeLinecap="round"
              animate={
                prefersReduced
                  ? undefined
                  : isStep1
                  ? { d: ['M 62 74 L 132 64', 'M 62 74 L 146 60', 'M 62 74 L 132 64'] }
                  : undefined
              }
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {isStep3 && (
              <circle cx="132" cy="53" r="4" fill="#FDE68A" />
            )}
          </g>

          {/* Animated pointing/communication arc */}
          <motion.path
            d={isStep1 ? 'M 225 144 Q 360 130 505 124' : 'M 218 136 Q 360 66 508 118'}
            fill="none"
            stroke={isStep1 ? '#F87171' : '#FDE68A'}
            strokeWidth="2.5"
            strokeDasharray="6 5"
            animate={prefersReduced ? undefined : { strokeDashoffset: [0, -22] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />

          {/* Mother figure in step 2 & 3 */}
          {!isStep1 && (
            <motion.g
              transform="translate(275, 42)"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <path d="M 8 142 C 12 104, 78 104, 82 142 Z" fill="#0EA5E9" />
              <circle cx="45" cy="70" r="28" fill="#F3C6A5" />
              <path d="M 16 68 C 18 36, 72 36, 74 68 C 60 52, 30 52, 16 68 Z" fill="#451A03" />
              <circle cx="38" cy="70" r="3" fill="#14213D" />
              <circle cx="55" cy="70" r="3" fill="#14213D" />
              <path d="M 39 83 Q 46 90 54 83" stroke="#14213D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              {/* Speech tag */}
              <rect x="-18" y="4" width="132" height="24" rx="8" fill="#FEF3C7" />
              <text x="48" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
                {isStep2 ? 'Plano interpsicológico' : 'Signo interiorizado'}
              </text>
            </motion.g>
          )}
          {isStep1 && (
            <g>
              <rect x="245" y="64" width="170" height="28" rx="9" fill="rgba(15,23,42,0.78)" stroke="#F87171" />
              <text x="330" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FECACA">
                Intento fallido de asimiento
              </text>
            </g>
          )}
        </g>
      );
    }

    // 2. CIENTIFICOS (Story 5: Kuhn paradigms & glasses hue shift)
    if (scene.character === 'cientificos') {
      const isCrisisShift = scene.id === 'h5-s3';
      const isAnomaly = scene.id === 'h5-s2';

      return (
        <g>
          {/* Ordered data grid or disrupted grid */}
          <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1.5">
            {[0, 1, 2, 3].map((row) => (
              <line key={`r-${row}`} x1="40" y1={42 + row * 34} x2="600" y2={42 + row * 34} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((col) => (
              <line key={`c-${col}`} x1={70 + col * 100} y1="28" x2={70 + col * 100} y2="165" />
            ))}
          </g>

          {/* Anomaly spike in h5-s2 & h5-s3 */}
          {(isAnomaly || isCrisisShift) && (
            <motion.g
              animate={prefersReduced ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ transformOrigin: '520px 76px' }}
            >
              <polygon points="520,44 548,98 492,98" fill="#EF4444" fillOpacity="0.88" stroke="#FCA5A5" strokeWidth="2" />
              <text x="520" y="88" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">!</text>
            </motion.g>
          )}

          {/* New constellation patterns revealed in h5-s3 */}
          {isCrisisShift && (
            <motion.g
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              stroke="#C084FC"
              strokeWidth="2"
              fill="#E9D5FF"
            >
              <circle cx="95" cy="60" r="5" />
              <circle cx="145" cy="95" r="5" />
              <circle cx="115" cy="135" r="5" />
              <line x1="95" y1="60" x2="145" y2="95" />
              <line x1="145" y1="95" x2="115" y2="135" />
            </motion.g>
          )}

          {/* Group of 3 researchers with animated paradigm glasses */}
          {[
            { x: 165, y: 58, shirt: '#2563EB', scale: 0.82 },
            { x: 265, y: 46, shirt: '#DB2777', scale: 0.94 },
            { x: 375, y: 60, shirt: '#7C3AED', scale: 0.82 },
          ].map((res, idx) => (
            <g key={idx} transform={`translate(${res.x}, ${res.y}) scale(${res.scale})`}>
              <path d="M 10 140 C 12 104, 88 104, 90 140 Z" fill={res.shirt} />
              <circle cx="50" cy="64" r="30" fill="#F7D3B8" />
              <path d="M 20 60 C 20 28, 80 28, 80 60 C 70 46, 30 46, 20 60 Z" fill="#1E1B4B" />
              {/* Paradigm glasses */}
              <motion.g
                fillOpacity="0.45"
                strokeWidth="2.5"
                animate={
                  prefersReduced
                    ? { stroke: isCrisisShift ? '#C084FC' : '#38BDF8', fill: isCrisisShift ? '#A855F7' : '#0284C7' }
                    : isCrisisShift
                    ? {
                        stroke: ['#38BDF8', '#C084FC', '#38BDF8'],
                        fill: ['#0284C7', '#A855F7', '#0284C7'],
                      }
                    : { stroke: '#38BDF8', fill: '#0284C7' }
                }
                transition={{ duration: 3, repeat: Infinity }}
              >
                <rect x="26" y="54" width="20" height="14" rx="4" />
                <rect x="54" y="54" width="20" height="14" rx="4" />
                <line x1="46" y1="61" x2="54" y2="61" />
              </motion.g>
            </g>
          ))}
        </g>
      );
    }

    // 3. CHINESE ROOM (h3-s1 & h3-s2)
    if (scene.id === 'h3-s2' || scene.id === 'h3-s1') {
      return (
        <g>
          {/* Room enclosure */}
          <rect x="115" y="28" width="410" height="146" rx="14" fill="rgba(15,23,42,0.65)" stroke="#2DD4BF" strokeWidth="2.5" />
          {/* Input slot */}
          <rect x="60" y="72" width="66" height="38" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="93" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94A3B8">INPUT</text>
          <motion.text
            x="93"
            y="104"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#38BDF8"
            animate={prefersReduced ? undefined : { x: [88, 128, 88] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            龍
          </motion.text>

          {/* Sofia + Rule manual */}
          <CharacterAvatar character="sofia" emotion={scene.emotion} x={210} y={32} scale={0.78} />
          <rect x="330" y="52" width="135" height="92" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <text x="397" y="73" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">
            MANUAL SINTÁCTICO
          </text>
          <text x="397" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14213D">
            Si 龍 → devolver 水
          </text>
          <text x="397" y="116" textAnchor="middle" fontSize="10" fill="#92400E">
            (Solo forma, sin sentido)
          </text>

          {/* Output slot */}
          <rect x="514" y="72" width="66" height="38" rx="8" fill="#1E293B" stroke="#2DD4BF" strokeWidth="2" />
          <text x="547" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94A3B8">OUTPUT</text>
          <motion.text
            x="547"
            y="104"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#2DD4BF"
            animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            水
          </motion.text>
        </g>
      );
    }

    // 4. COMPLEXITY NETWORK (h1-s3)
    if (scene.id === 'h1-s3') {
      const nodes = [
        { cx: 110, cy: 62, label: 'Sueño', color: '#38BDF8' },
        { cx: 215, cy: 132, label: 'Ansiedad', color: '#F59E0B' },
        { cx: 425, cy: 132, label: 'Técnica', color: '#2DD4BF' },
        { cx: 530, cy: 62, label: 'Saberes', color: '#C084FC' },
        { cx: 320, cy: 48, label: 'Consigna', color: '#FDE68A' },
      ];
      return (
        <g>
          <g stroke="#2DD4BF" strokeOpacity="0.6" strokeWidth="2">
            <motion.line
              x1="110" y1="62" x2="215" y2="132"
              strokeDasharray="6 4"
              animate={prefersReduced ? undefined : { strokeDashoffset: [0, -20] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.line
              x1="215" y1="132" x2="425" y2="132"
              strokeDasharray="6 4"
              animate={prefersReduced ? undefined : { strokeDashoffset: [0, 20] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <line x1="425" y1="132" x2="530" y2="62" />
            <line x1="110" y1="62" x2="320" y2="48" />
            <line x1="320" y1="48" x2="530" y2="62" />
            <line x1="215" y1="132" x2="320" y2="48" />
          </g>
          {nodes.map((n, idx) => (
            <motion.g
              key={n.label}
              animate={prefersReduced ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 2.4, delay: idx * 0.25, repeat: Infinity }}
              style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
            >
              <circle cx={n.cx} cy={n.cy} r="24" fill="#0F172A" stroke={n.color} strokeWidth="2.5" />
              <text x={n.cx} y={n.cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#F8FAFC">
                {n.label}
              </text>
            </motion.g>
          ))}
        </g>
      );
    }

    // 5. HIERARCHICAL PYRAMID (h2-s4)
    if (scene.id === 'h2-s4') {
      return (
        <g>
          <CharacterAvatar character="profesora" emotion={scene.emotion} x={75} y={32} scale={0.85} />
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Base asociativa */}
            <polygon points="270,164 560,164 525,108 305,108" fill="#F59E0B" fillOpacity="0.88" stroke="#FDE68A" strokeWidth="2" />
            <text x="415" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14213D">
              Base: Aprendizaje Asociativo (acumulativo)
            </text>
            {/* Cúspide constructiva */}
            <polygon points="315,102 515,102 415,34" fill="#2DD4BF" fillOpacity="0.92" stroke="#CCFBF1" strokeWidth="2" />
            <text x="415" y="84" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F172A">
              Reestructuración
            </text>
          </motion.g>
        </g>
      );
    }

    // 6. ZDP BRIDGE (h6-s2 & h6-s3)
    if (scene.id === 'h6-s2' || scene.id === 'h6-s3') {
      return (
        <g>
          {/* Left island: Nivel Real */}
          <rect x="48" y="128" width="150" height="44" rx="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <text x="123" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E2E8F0">
            Nivel Real (solo)
          </text>

          {/* Right island: Nivel Potencial */}
          <rect x="442" y="128" width="150" height="44" rx="12" fill="#0F766E" stroke="#2DD4BF" strokeWidth="2" />
          <text x="517" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill="#CCFBF1">
            Nivel Potencial
          </text>

          {/* Animated ZDP Bridge */}
          <motion.path
            d="M 198 134 Q 320 72 442 134"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="5"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <rect x="242" y="54" width="156" height="28" rx="10" fill="#7C3AED" />
          <text x="320" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            Zona de Desarrollo Próximo
          </text>

          <CharacterAvatar character={scene.character} emotion={scene.emotion} x={270} y={70} scale={0.62} />
        </g>
      );
    }

    // Default expressive scene with character portrait + thematic floating badge
    return (
      <g>
        <motion.g
          stroke={p.accent}
          strokeOpacity="0.28"
          strokeWidth="2"
          fill="none"
          animate={prefersReduced ? undefined : { opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          <circle cx="95" cy="60" r="38" />
          <circle cx="545" cy="70" r="52" />
          <line x1="95" y1="60" x2="210" y2="120" />
          <line x1="545" y1="70" x2="430" y2="135" />
          <line x1="210" y1="120" x2="430" y2="135" />
        </motion.g>
        <CharacterAvatar character={scene.character} emotion={scene.emotion} x={260} y={32} scale={1} />
      </g>
    );
  };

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

        {renderSpecializedScene()}

        {/* Concept pill badge */}
        <rect x="24" y="186" width="592" height="36" rx="12" fill="rgba(15, 23, 42, 0.78)" />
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
