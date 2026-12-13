'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  FileText,
  Film,
  RotateCcw,
} from 'lucide-react';
import { MODULE_CAPSULES, type CapsuleScene } from '@/content/modules/capsulesData';
import type { ModuleId } from '@/types/academic';

function CapsuleStageVisual({ scene, accentColor }: { scene: CapsuleScene; accentColor: string }) {
  return (
    <svg
      viewBox="0 0 640 210"
      className="w-full h-auto block"
      role="img"
      aria-label={`Escena animada: ${scene.title}`}
    >
      <defs>
        <linearGradient id={`cap-bg-${scene.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>
      <rect width="640" height="210" fill={`url(#cap-bg-${scene.id})`} />

      {/* Subtle grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="52" x2="640" y2="52" />
        <line x1="0" y1="105" x2="640" y2="105" />
        <line x1="0" y1="158" x2="640" y2="158" />
        <line x1="160" y1="0" x2="160" y2="210" />
        <line x1="320" y1="0" x2="320" y2="210" />
        <line x1="480" y1="0" x2="480" y2="210" />
      </g>

      {/* Scene-specific schematic animated illustration */}
      {(scene.visualType === 'network' || scene.visualType === 'constellation') && (
        <g>
          <motion.line
            x1="150"
            y1="105"
            x2="320"
            y2="58"
            stroke="#2DD4BF"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7 }}
          />
          <motion.line
            x1="320"
            y1="58"
            x2="490"
            y2="105"
            stroke="#A78BFA"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          />
          <motion.line
            x1="150"
            y1="105"
            x2="320"
            y2="152"
            stroke="#F59E0B"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          />
          <motion.line
            x1="320"
            y1="152"
            x2="490"
            y2="105"
            stroke="#2DD4BF"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          />
          {[
            { cx: 150, cy: 105, r: 22, fill: accentColor },
            { cx: 320, cy: 58, r: 24, fill: '#2DD4BF' },
            { cx: 490, cy: 105, r: 22, fill: '#F59E0B' },
            { cx: 320, cy: 152, r: 20, fill: '#A78BFA' },
          ].map((n, i) => (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill={n.fill}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: i * 0.12 }}
            />
          ))}
        </g>
      )}

      {scene.visualType === 'hologram' && (
        <g>
          {[76, 52, 28].map((r, i) => (
            <motion.circle
              key={r}
              cx="320"
              cy="105"
              r={r}
              fill="none"
              stroke={i === 0 ? '#2DD4BF' : i === 1 ? '#A78BFA' : '#F59E0B'}
              strokeWidth={3 - i * 0.5}
              strokeDasharray={i === 1 ? '6 4' : undefined}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            />
          ))}
          <text x="320" y="109" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
            TODO ↔ PARTE
          </text>
        </g>
      )}

      {(scene.visualType === 'scale' || scene.visualType === 'axes' || scene.visualType === 'table') && (
        <g>
          <motion.rect
            x="92"
            y="55"
            width="180"
            height="100"
            rx="16"
            fill="rgba(245, 158, 11, 0.22)"
            stroke="#F59E0B"
            strokeWidth="2"
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.rect
            x="368"
            y="55"
            width="180"
            height="100"
            rx="16"
            fill="rgba(45, 212, 191, 0.22)"
            stroke="#2DD4BF"
            strokeWidth="2"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          <text x="320" y="112" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="800">
            ↔
          </text>
          <text x="182" y="110" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            Polo A / Base
          </text>
          <text x="458" y="110" textAnchor="middle" fill="#99F6E4" fontSize="12" fontWeight="700">
            Polo B / Síntesis
          </text>
        </g>
      )}

      {(scene.visualType === 'hierarchy' || scene.visualType === 'zdp') && (
        <g>
          <motion.rect
            x="160"
            y="132"
            width="320"
            height="42"
            rx="10"
            fill="rgba(124, 58, 237, 0.35)"
            stroke="#A78BFA"
            strokeWidth="2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          />
          <motion.rect
            x="210"
            y="78"
            width="220"
            height="42"
            rx="10"
            fill="rgba(45, 212, 191, 0.3)"
            stroke="#2DD4BF"
            strokeWidth="2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          />
          <motion.rect
            x="258"
            y="26"
            width="124"
            height="38"
            rx="10"
            fill="rgba(245, 158, 11, 0.35)"
            stroke="#F59E0B"
            strokeWidth="2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
          />
          <text x="320" y="157" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
            {scene.visualType === 'zdp' ? 'Nivel Real (autónomo)' : 'Base asociativa / interpsicológica'}
          </text>
          <text x="320" y="103" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
            {scene.visualType === 'zdp' ? 'ZDP (mediación social)' : 'Reorganización / Interiorización'}
          </text>
          <text x="320" y="49" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="700">
            {scene.visualType === 'zdp' ? 'Nivel Potencial' : 'Salto cualitativo'}
          </text>
        </g>
      )}

      {(scene.visualType === 'strategy' ||
        scene.visualType === 'greek' ||
        scene.visualType === 'china' ||
        scene.visualType === 'pointing' ||
        scene.visualType === 'glasses') && (
        <g>
          <motion.path
            d="M 100 140 Q 220 40 320 105 T 540 72"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9 }}
          />
          {[
            { x: 100, y: 140, label: '1' },
            { x: 320, y: 105, label: '2' },
            { x: 540, y: 72, label: '3' },
          ].map((pt, i) => (
            <motion.g
              key={pt.label}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.22 }}
            >
              <circle cx={pt.x} cy={pt.y} r="18" fill={i === 1 ? '#7C3AED' : '#F59E0B'} />
              <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
                {pt.label}
              </text>
            </motion.g>
          ))}
        </g>
      )}

      {/* Top badge */}
      <rect x="20" y="16" width="220" height="26" rx="13" fill="rgba(124, 58, 237, 0.85)" />
      <text x="34" y="33" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
        {scene.keyBadge}
      </text>
    </svg>
  );
}

export function ModuleVideoCapsule({
  moduleId,
  accentColor,
}: {
  moduleId: ModuleId;
  accentColor: string;
}) {
  const capsule = MODULE_CAPSULES[moduleId];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState<0.85 | 1 | 1.25>(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const timerRef = useRef<number | null>(null);

  const scene = capsule.scenes[sceneIdx] ?? capsule.scenes[0];

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    stopSpeech();

    if (!playing) return;

    const current = capsule.scenes[sceneIdx];
    if (!current) return;

    const advance = () => {
      if (sceneIdx < capsule.scenes.length - 1) {
        setSceneIdx((idx) => idx + 1);
      } else {
        setPlaying(false);
      }
    };

    const canSpeak =
      !muted &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    if (canSpeak) {
      const utter = new SpeechSynthesisUtterance(current.narration);
      utter.lang = 'es-AR';
      utter.rate = rate;
      utter.onend = () => advance();
      utter.onerror = () => {
        timerRef.current = window.setTimeout(advance, Math.round((current.durationSec * 1000) / rate));
      };
      window.speechSynthesis.speak(utter);
    } else {
      timerRef.current = window.setTimeout(advance, Math.round((current.durationSec * 1000) / rate));
    }

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      stopSpeech();
    };
  }, [playing, sceneIdx, muted, rate, capsule.scenes]);

  return (
    <section
      aria-label={capsule.title}
      className="surface-card rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            Cápsula Audiovisual Interactiva · 100% Gratuita y Offline ({capsule.totalDurationLabel})
          </p>
          <h2 className="text-base sm:text-lg font-extrabold">{capsule.title}</h2>
          <p className="text-xs text-[var(--fg-muted)]">{capsule.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          {showTranscript ? 'Ocultar guion' : 'Ver guion completo'}
        </button>
      </div>

      {/* Animated Stage + Subtitles */}
      <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#0F172A]">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.25 }}
          >
            <CapsuleStageVisual scene={scene} accentColor={accentColor} />
          </motion.div>
        </AnimatePresence>

        <div className="px-4 py-3 bg-slate-950 text-white space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300 font-semibold">
            <span>
              Escena {sceneIdx + 1} de {capsule.scenes.length}: {scene.title}
            </span>
            <span>{playing ? 'Reproduciendo' : 'En pausa'}</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-relaxed">
            {scene.narration}
          </p>
        </div>
      </div>

      {/* Progress bar by scene */}
      <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Progreso por escena">
        {capsule.scenes.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSceneIdx(idx)}
            aria-label={`Ir a escena ${idx + 1}: ${sc.title}`}
            className={`h-2.5 rounded-full transition-colors ${
              idx < sceneIdx
                ? 'bg-[#2DD4BF]'
                : idx === sceneIdx
                ? 'bg-[#7C3AED]'
                : 'bg-[var(--border-subtle)]'
            }`}
          />
        ))}
      </div>

      {/* Player Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-10"
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" /> Reproducir cápsula
              </>
            )}
          </button>

          <button
            type="button"
            disabled={sceneIdx === 0}
            onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
            aria-label="Escena anterior"
            className="p-2 rounded-xl border border-[var(--border-subtle)] disabled:opacity-40 min-w-10 min-h-10 flex items-center justify-center"
          >
            <SkipBack className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={sceneIdx >= capsule.scenes.length - 1}
            onClick={() => setSceneIdx((i) => Math.min(capsule.scenes.length - 1, i + 1))}
            aria-label="Siguiente escena"
            className="p-2 rounded-xl border border-[var(--border-subtle)] disabled:opacity-40 min-w-10 min-h-10 flex items-center justify-center"
          >
            <SkipForward className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setSceneIdx(0);
            }}
            aria-label="Reiniciar cápsula"
            className="p-2 rounded-xl border border-[var(--border-subtle)] min-w-10 min-h-10 flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Activar narración por voz' : 'Silenciar narración por voz'}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
          >
            {muted ? (
              <>
                <VolumeX className="w-4 h-4" aria-hidden="true" /> Sin voz
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" aria-hidden="true" /> Voz
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 0.85 : 1))}
            aria-label={`Velocidad de reproducción: ${rate}x`}
            className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
          >
            {rate}x
          </button>
        </div>
      </div>

      {showTranscript && (
        <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 space-y-2.5 text-xs">
          <p className="font-extrabold">Guion completo de la cápsula (accesible)</p>
          {capsule.scenes.map((sc, i) => (
            <p key={sc.id} className="leading-relaxed">
              <strong>
                {i + 1}. {sc.title}:
              </strong>{' '}
              {sc.narration}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
