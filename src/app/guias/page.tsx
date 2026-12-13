'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Clock, Calendar, ArrowRight, HeartHandshake, BookOpenCheck } from 'lucide-react';
import { useProgress } from '@/features/progress/ProgressContext';
import { daysUntil } from '@/lib/utils';

const URGENCY_TRACKS = [
  {
    id: '15min',
    title: 'Tengo 15 minutos',
    tag: 'Microsesión',
    steps: [
      '5 min: Elegí un concepto en Nivel 1 (Explicámelo fácil) y Nivel 2 (Teoría).',
      '5 min: Completá 10 flashcards pendientes con recuperación activa.',
      '5 min: Hacé 5 preguntas del Desafío Rápido.',
    ],
    ctaHref: '/practicar/flashcards',
    ctaLabel: 'Arrancar microsesión ahora →',
  },
  {
    id: '30min',
    title: 'Tengo 30 minutos',
    tag: 'Sesión diaria ideal',
    steps: [
      '12 min: Estudiá un bloque conceptual completo en sus 6 niveles.',
      '10 min: Leé una PsicoHistoria o experimentá una simulación en PsicoLab.',
      '8 min: Practicá Verdadero/Falso o Detective de Errores.',
    ],
    ctaHref: '/estudiar',
    ctaLabel: 'Ir a los módulos →',
  },
  {
    id: '60min',
    title: 'Tengo una hora',
    tag: 'Sesión profunda',
    steps: [
      '20 min: Dos bloques teóricos con ejemplos y conexiones.',
      '15 min: Analizá 2 casos de Detective de la Psicología.',
      '15 min: Simulacro por autor.',
      '10 min: Revisión de errores y descanso breve (sin sobrecargar).',
    ],
    ctaHref: '/examenes',
    ctaLabel: 'Iniciar sesión guiada →',
  },
  {
    id: '7dias',
    title: 'Me quedan siete días',
    tag: 'Plan espaciado',
    steps: [
      'Días 1–2: M1 (Morin) + M2 (Chamorro) + flashcards espaciadas.',
      'Días 3–4: M3 y M4 (Pozo Caps. 2 y 3) + Tabla Mecanicismo vs. Organicismo.',
      'Días 5–6: M5 (Colombo), M6 (Klimovsky/Kuhn) y M7 (Wertsch).',
      'Día 7: M8 (Relación entre autores) + Simulacro completo + buen descanso nocturno.',
    ],
    ctaHref: '/estudiar/m1-morin',
    ctaLabel: 'Comenzar Día 1 →',
  },
  {
    id: '3dias',
    title: 'Me quedan tres días',
    tag: 'Plan intensivo saludable',
    steps: [
      'Día 1: Morin, Chamorro y Pozo Cap. 2 + Simulacro rápido.',
      'Día 2: Pozo Cap. 3, Colombo, Klimovsky/Kuhn y Wertsch + Detective de errores.',
      'Día 3: Módulo 8 (4 ejes integradores) + Simulacro integrador + repaso de dudas.',
    ],
    ctaHref: '/estudiar/m8-relaciones',
    ctaLabel: 'Ir al Módulo 8 integrador →',
  },
  {
    id: 'manana',
    title: 'Rindo mañana',
    tag: 'Priorización estratégica',
    steps: [
      'Revisá las 11 distinciones críticas y errores frecuentes en Biblioteca de Resúmenes.',
      'Repasá el Módulo 8 (los 4 ejes de relación entre autores).',
      'Hacé un Simulacro Rápido (10 preguntas) y luego dormí bien: consolidar memoria requiere sueño.',
    ],
    ctaHref: '/resumenes',
    ctaLabel: 'Abrir Biblioteca de Resúmenes →',
  },
  {
    id: 'hoy',
    title: 'Rindo hoy',
    tag: 'Repaso sintético sin pánico',
    steps: [
      'Leé solo el resumen sintético y la Tabla Mecanicismo vs. Organicismo.',
      'Mirá el Mapa Mental «Todo está conectado» para refrescar puentes entre autores.',
      'Evitá estudiar temas nuevos a último minuto: confiá en lo trabajado y respirá tranquilo.',
    ],
    ctaHref: '/mapa',
    ctaLabel: 'Ver Mapa Mental →',
  },
];

export default function GuiasPage() {
  const { store, updatePreferences } = useProgress();
  const shouldReduceMotion = useReducedMotion();
  const [selectedTrack, setSelectedTrack] = useState('30min');
  const remaining = daysUntil(store.preferences.examDateISO);

  const track = URGENCY_TRACKS.find((t) => t.id === selectedTrack) ?? URGENCY_TRACKS[1];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          Guías de Estudio y Modo Urgencia
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Elegí tu recorrido según el tiempo real que tenés
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Configurá la fecha de tu parcial para ajustar automáticamente tus intervalos de repetición
          espaciada. No promovemos maratones agotadoras ni sacrificar el descanso.
        </p>
      </div>

      {/* Exam Date & Daily Minutes Planner */}
      <section className="surface-card rounded-2xl p-5 grid sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs font-bold">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
            Fecha y hora de tu parcial
          </span>
          <input
            type="date"
            value={store.preferences.examDateISO ? store.preferences.examDateISO.slice(0, 10) : ''}
            onChange={(e) =>
              updatePreferences({
                examDateISO: e.target.value ? new Date(`${e.target.value}T09:00:00`).toISOString() : null,
              })
            }
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
          />
          {remaining !== null && remaining >= 0 && (
            <p className="text-[11px] text-[#0D9488] dark:text-[#2DD4BF]">
              Faltan {remaining} día(s): los repasos espaciados se ajustarán automáticamente.
            </p>
          )}
        </label>

        <label className="space-y-1.5 text-xs font-bold">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            Minutos diarios realistas ({store.preferences.dailyMinutesGoal} min/día)
          </span>
          <input
            type="range"
            min={15}
            max={120}
            step={15}
            value={store.preferences.dailyMinutesGoal}
            onChange={(e) => updatePreferences({ dailyMinutesGoal: Number(e.target.value) })}
            className="w-full"
          />
          <p className="text-[11px] text-[var(--fg-muted)]">
            Sesiones cortas y espaciadas rinden mejor que estudiar muchas horas seguidas sin dormir.
          </p>
        </label>
      </section>

      {/* 7 Urgency Mode Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {URGENCY_TRACKS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTrack(t.id)}
            className={`p-3 rounded-xl border text-left transition-colors min-h-14 ${
              selectedTrack === t.id
                ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED]'
                : 'surface-card hover:border-[#7C3AED]'
            }`}
          >
            <p className="font-bold text-xs leading-tight">{t.title}</p>
            <p className={`text-[10px] mt-0.5 ${selectedTrack === t.id ? 'text-slate-200' : 'text-[var(--fg-muted)]'}`}>
              {t.tag}
            </p>
          </button>
        ))}
      </div>

      {/* Selected Track Detail */}
      <AnimatePresence mode="wait">
        <motion.section
          key={track.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="surface-card rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-[#7C3AED]">{track.tag}</span>
              <h2 className="text-xl font-extrabold">{track.title}</h2>
            </div>
            <HeartHandshake className="w-6 h-6 text-[#0D9488]" aria-hidden="true" />
          </div>
          <ol className="list-decimal pl-5 space-y-2 text-sm">
            {track.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <Link
            href={track.ctaHref}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-11"
          >
            {track.ctaLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.section>
      </AnimatePresence>

      {/* Evidence-based Study Strategies Note */}
      <section className="surface-card rounded-2xl p-5 space-y-3 text-xs">
        <h3 className="font-extrabold text-sm flex items-center gap-2">
          <BookOpenCheck className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
          Estrategias de estudio con evidencia (Dunlosky et al., 2013; Weinstein et al., 2018)
        </h3>
        <p className="text-[var(--fg-secondary)]">
          Ninguna técnica garantiza por sí sola aprobar un examen y no todas cuentan con el mismo
          nivel de respaldo empírico:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-[var(--fg-secondary)]">
          <li>
            <strong>Mayor respaldo empírico (alta utilidad):</strong> práctica de recuperación
            (active recall / autoevaluarse) y práctica distribuida/espaciada en el tiempo.
          </li>
          <li>
            <strong>Utilidad moderada:</strong> autoexplicación (ej. Técnica Feynman), elaboración y
            práctica intercalada entre autores.
          </li>
          <li>
            <strong>Menor utilidad relativa si se usan solas:</strong> releer pasivamente y subrayar
            sin recuperar ni aplicar los conceptos.
          </li>
        </ul>
      </section>
    </div>
  );
}
