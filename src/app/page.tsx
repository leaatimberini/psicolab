'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Gamepad2,
  Network,
  Sparkles,
  Target,
  BookMarked,
  AlertCircle,
  CheckCircle2,
  MessageCircleQuestion,
} from 'lucide-react';
import { useProgress } from '@/features/progress/ProgressContext';
import { MODULES } from '@/content/modules/modulesData';
import { ALL_CONCEPTS } from '@/content/concepts';
import { FLASHCARDS } from '@/content/flashcards/flashcardsData';
import { buildAdaptiveRecommendations } from '@/features/spaced-repetition/engine';
import { daysUntil, formatDateAR, MASTERY_META } from '@/lib/utils';

export default function DashboardPage() {
  const { store, hydrated } = useProgress();

  const stats = useMemo(() => {
    const totalConcepts = ALL_CONCEPTS.length;
    const progressValues = Object.values(store.conceptProgress);
    const mastered = progressValues.filter(
      (p) => p.mastery === 'comprendido' || p.mastery === 'consolidado'
    ).length;
    const needsReinforcement = progressValues.filter(
      (p) => p.mastery === 'necesita_refuerzo'
    );
    const refTime = new Date(store.updatedAt).getTime();
    const dueFlashcards = FLASHCARDS.filter((fc) => {
      const r = store.flashcardReviews[fc.id];
      return r ? new Date(r.nextReviewAt).getTime() <= refTime : false;
    }).length;
    const overallPct = Math.round(
      progressValues.reduce((acc, p) => acc + MASTERY_META[p.mastery].percent, 0) /
        Math.max(1, totalConcepts)
    );
    return {
      totalConcepts,
      mastered,
      needsReinforcement,
      dueFlashcards,
      overallPct,
    };
  }, [store]);

  const recommendations = useMemo(
    () => buildAdaptiveRecommendations(store, ALL_CONCEPTS),
    [store]
  );

  const primaryAction = recommendations[0] ?? {
    title: 'Comenzá por Edgar Morin (Módulo 1)',
    reason: 'Construí la base epistemológica de la complejidad antes de pasar a Pozo y Vygotsky.',
    href: '/estudiar/m1-morin',
    priority: 'normal' as const,
  };

  const remainingDays = daysUntil(store.preferences.examDateISO);

  const greetingName = store.preferences.studentName.trim()
    ? `${store.preferences.studentName.trim()}, hoy`
    : 'Hoy';

  const missions = [
    {
      label: 'Explorá al menos 3 conceptos en 6 niveles',
      done: Object.keys(store.conceptProgress).length >= 3,
      href: '/estudiar',
    },
    {
      label: 'Completá una PsicoHistoria interactiva',
      done: store.completedStories.length >= 1,
      href: '/historias',
    },
    {
      label: 'Experimentá una simulación en PsicoLab',
      done: store.completedLabs.length >= 1,
      href: '/laboratorio',
    },
    {
      label: 'Realizá un simulacro de parcial',
      done: store.examHistory.length >= 1,
      href: '/examenes',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero / Welcome Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#14213D] via-[#1E2E56] to-[#4C1D95] text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#2DD4BF]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Teorías y Sistemas Psicológicos II — Apoyo Independiente
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {greetingName} vamos a conectar lo que ya sabés con lo que todavía te cuesta.
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {primaryAction.reason}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={primaryAction.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2DD4BF] text-[#14213D] font-bold text-sm hover:bg-[#5EEAD4] transition-colors min-h-11"
              >
                <span>{primaryAction.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/examenes"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors min-h-11"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>Simulador de parcial</span>
              </Link>
            </div>
          </div>

          {/* Exam countdown card */}
          <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4 min-w-[210px] space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Calendar className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Fecha del parcial</span>
            </div>
            {hydrated && store.preferences.examDateISO ? (
              <div>
                <p className="text-2xl font-extrabold">
                  {remainingDays !== null && remainingDays >= 0
                    ? remainingDays === 0
                      ? '¡Hoy!'
                      : `${remainingDays} día${remainingDays === 1 ? '' : 's'}`
                    : 'Fecha pasada'}
                </p>
                <p className="text-xs text-slate-300">
                  {formatDateAR(store.preferences.examDateISO)} · Meta:{' '}
                  {store.preferences.dailyMinutesGoal} min/día
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                <p className="text-sm font-semibold">Sin fecha configurada</p>
                <Link
                  href="/guias"
                  className="inline-block text-xs font-bold text-[#2DD4BF] underline underline-offset-2"
                >
                  Configurar fecha y plan realista →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core Metrics Strip */}
      <section aria-label="Resumen de estado de estudio" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="surface-card rounded-2xl p-4 space-y-1">
          <p className="text-xs font-semibold text-[var(--fg-muted)]">Progreso general</p>
          <p className="text-2xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
            {hydrated ? `${stats.overallPct}%` : '—'}
          </p>
          <p className="text-xs text-[var(--fg-muted)]">
            {stats.mastered} de {stats.totalConcepts} conceptos comprendidos
          </p>
        </div>

        <div className="surface-card rounded-2xl p-4 space-y-1">
          <p className="text-xs font-semibold text-[var(--fg-muted)]">Repasos pendientes</p>
          <p className="text-2xl font-extrabold text-[#0D9488] dark:text-[#2DD4BF]">
            {hydrated ? stats.dueFlashcards : '—'}
          </p>
          <Link
            href="/practicar/flashcards"
            className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
          >
            Ir a flashcards →
          </Link>
        </div>

        <div className="surface-card rounded-2xl p-4 space-y-1">
          <p className="text-xs font-semibold text-[var(--fg-muted)]">Necesitan refuerzo</p>
          <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            {hydrated ? stats.needsReinforcement.length : '—'}
          </p>
          <p className="text-xs text-[var(--fg-muted)]">
            Detectados por tu práctica activa
          </p>
        </div>

        <div className="surface-card rounded-2xl p-4 space-y-1">
          <p className="text-xs font-semibold text-[var(--fg-muted)]">Meta diaria</p>
          <p className="text-2xl font-extrabold">
            {hydrated ? `${store.preferences.dailyMinutesGoal} min` : '30 min'}
          </p>
          <Link
            href="/guias"
            className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
          >
            Elegir modo urgencia →
          </Link>
        </div>
      </section>

      {/* Quick Access Experiences */}
      <section aria-label="Accesos rápidos a experiencias de aprendizaje" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { href: '/estudiar', title: '8 Módulos', sub: '6 niveles c/u', icon: BookOpen, color: 'text-[#7C3AED]' },
          { href: '/historias', title: 'PsicoHistorias', sub: '6 capítulos', icon: BookMarked, color: 'text-pink-600 dark:text-pink-400' },
          { href: '/laboratorio', title: 'PsicoLab', sub: '8 simulaciones', icon: FlaskConical, color: 'text-teal-600 dark:text-teal-400' },
          { href: '/practicar', title: '11 Juegos', sub: '+150 flashcards', icon: Gamepad2, color: 'text-amber-600 dark:text-amber-400' },
          { href: '/mapa', title: 'Mapa Mental', sub: 'Todo conectado', icon: Network, color: 'text-blue-600 dark:text-blue-400' },
          { href: '/tutor', title: 'PsicoTutor', sub: 'Local y verificado', icon: MessageCircleQuestion, color: 'text-emerald-600 dark:text-emerald-400' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.035, ease: 'easeOut' }}
            >
              <Link
                href={item.href}
                className="surface-card rounded-2xl p-4 flex flex-col gap-2 hover:border-[#7C3AED] transition-colors h-full"
              >
                <Icon className={`w-5 h-5 ${item.color}`} aria-hidden="true" />
                <div>
                  <p className="font-bold text-sm leading-tight">{item.title}</p>
                  <p className="text-xs text-[var(--fg-muted)]">{item.sub}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </section>

      {/* Two-Column Adaptive Panel: Recommendations + Missions */}
      <div className="grid lg:grid-cols-3 gap-5">
        <section className="lg:col-span-2 surface-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Target className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
              Recomendaciones adaptativas para hoy
            </h2>
            <Link href="/guias" className="text-xs font-semibold text-[#7C3AED] hover:underline">
              Ver planes por tiempo
            </Link>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <Link
                key={i}
                href={rec.href}
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {rec.priority === 'alta' && (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                    )}
                    <p className="font-bold text-sm">{rec.title}</p>
                  </div>
                  <p className="text-xs text-[var(--fg-secondary)]">{rec.reason}</p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[var(--fg-muted)] mt-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className="surface-card rounded-2xl p-5 space-y-4">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#0D9488]" aria-hidden="true" />
            Misiones de estudio
          </h2>
          <ul className="space-y-2.5">
            {missions.map((m, idx) => (
              <motion.li
                key={m.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.04, ease: 'easeOut' }}
              >
                <Link
                  href={m.href}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[var(--bg-surface-muted)] transition-colors"
                >
                  <motion.span
                    initial={false}
                    animate={{ scale: m.done ? [1, 1.2, 1] : 1 }}
                    transition={{ duration: 0.28 }}
                    className="mt-0.5 shrink-0 inline-flex"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        m.done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </motion.span>
                  <span
                    className={`text-xs font-medium transition-colors ${
                      m.done ? 'line-through text-[var(--fg-muted)]' : 'text-[var(--fg-primary)]'
                    }`}
                  >
                    {m.label}
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
          <p className="text-[11px] text-[var(--fg-muted)] pt-1">
            Gamificación saludable: sin vidas limitadas, sin castigos por equivocarte y sin bloqueos.
          </p>
        </section>
      </div>

      {/* Progress by Module / Author */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Progreso por módulo y autor</h2>
          <Link href="/estudiar" className="text-xs font-semibold text-[#7C3AED] hover:underline">
            Ver todos los módulos →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULES.map((mod, idx) => {
            const concepts = ALL_CONCEPTS.filter((c) => c.moduleId === mod.id);
            const avg =
              concepts.length > 0
                ? Math.round(
                    concepts.reduce((acc, c) => {
                      const st = store.conceptProgress[c.id]?.mastery ?? 'sin_estudiar';
                      return acc + MASTERY_META[st].percent;
                    }, 0) / concepts.length
                  )
                : 0;
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.04, ease: 'easeOut' }}
              >
                <Link
                  href={`/estudiar/${mod.id}`}
                  className="block p-4 rounded-2xl border border-[var(--border-subtle)] hover:border-[#7C3AED] transition-colors space-y-2.5 h-full"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                      Módulo {mod.number}
                    </span>
                    <span className="text-xs font-bold">{hydrated ? `${avg}%` : '0%'}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-snug">{mod.author}</p>
                    <p className="text-xs text-[var(--fg-muted)] line-clamp-1">{mod.title}</p>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-surface-muted)] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: `${hydrated ? avg : 0}%` }}
                      transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 + idx * 0.03 }}
                      style={{ backgroundColor: mod.accentColor }}
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
