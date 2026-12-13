'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, RotateCw, Layers, Sparkles } from 'lucide-react';
import { FLASHCARDS } from '@/content/flashcards/flashcardsData';
import { MODULES } from '@/content/modules/modulesData';
import { useProgress } from '@/features/progress/ProgressContext';
import type { Difficulty, FlashcardRating } from '@/types/learning-helpers';

export default function FlashcardsPage() {
  const { store, recordFlashcardReview } = useProgress();
  const shouldReduceMotion = useReducedMotion();
  const [moduleFilter, setModuleFilter] = useState<string>('todos');
  const [diffFilter, setDiffFilter] = useState<'todas' | Difficulty>('todas');
  const [onlyPending, setOnlyPending] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const filtered = useMemo(() => {
    const refTime = new Date(store.updatedAt).getTime();
    return FLASHCARDS.filter((fc) => {
      if (moduleFilter !== 'todos' && fc.moduleId !== moduleFilter) return false;
      if (diffFilter !== 'todas' && fc.difficulty !== diffFilter) return false;
      if (onlyPending) {
        const rev = store.flashcardReviews[fc.id];
        if (rev && new Date(rev.nextReviewAt).getTime() > refTime) return false;
      }
      return true;
    });
  }, [moduleFilter, diffFilter, onlyPending, store.flashcardReviews, store.updatedAt]);

  const safeIndex = filtered.length > 0 ? index % filtered.length : 0;
  const card = filtered[safeIndex];

  const handleRate = (rating: FlashcardRating) => {
    if (!card) return;
    recordFlashcardReview(card.id, rating);
    setRevealed(false);
    if (!onlyPending) {
      setIndex((i) => (i + 1) % Math.max(1, filtered.length));
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <Link
          href="/practicar"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--fg-muted)] hover:text-[var(--fg-primary)] min-h-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Volver a Juegos y Práctica
        </Link>
        <span className="text-xs font-bold text-[var(--fg-muted)]">
          {filtered.length} tarjetas disponibles
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          Recuperación Activa + Repetición Espaciada
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Flashcards Inteligentes (150)</h1>
        <p className="text-sm text-[var(--fg-secondary)]">
          Intentá formular la respuesta mentalmente antes de revelarla. Tu autoevaluación ajusta
          automáticamente el próximo repaso.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2.5 items-center">
        <select
          value={moduleFilter}
          onChange={(e) => {
            setModuleFilter(e.target.value);
            setIndex(0);
            setRevealed(false);
          }}
          aria-label="Filtrar flashcards por módulo"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold min-h-10"
        >
          <option value="todos">Todos los módulos</option>
          {MODULES.map((m) => (
            <option key={m.id} value={m.id}>
              M{m.number} — {m.author}
            </option>
          ))}
        </select>

        <select
          value={diffFilter}
          onChange={(e) => {
            setDiffFilter(e.target.value as 'todas' | Difficulty);
            setIndex(0);
            setRevealed(false);
          }}
          aria-label="Filtrar flashcards por dificultad"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold min-h-10"
        >
          <option value="todas">Todas las dificultades</option>
          <option value="inicial">Inicial</option>
          <option value="intermedio">Intermedio</option>
          <option value="avanzado">Avanzado</option>
        </select>

        <label className="inline-flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] min-h-10 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyPending}
            onChange={(e) => {
              setOnlyPending(e.target.checked);
              setIndex(0);
              setRevealed(false);
            }}
          />
          Solo pendientes
        </label>
      </div>

      <AnimatePresence mode="wait">
        {!card ? (
          <motion.div
            key="empty"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            className="surface-card rounded-2xl p-8 text-center space-y-3"
          >
            <Sparkles className="w-8 h-8 text-emerald-500 mx-auto" aria-hidden="true" />
            <p className="font-extrabold">¡No tenés tarjetas pendientes en este filtro!</p>
            <button
              type="button"
              onClick={() => {
                setOnlyPending(false);
                setModuleFilter('todos');
                setDiffFilter('todas');
              }}
              className="px-4 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-10"
            >
              Mostrar todas las tarjetas
            </button>
          </motion.div>
        ) : (
          <div key={card.id} style={{ perspective: 1200 }}>
            <motion.section
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, rotateX: -6 }}
              transition={{ duration: 0.22 }}
              className="surface-card rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  Tarjeta {safeIndex + 1} de {filtered.length} · {card.author}
                </span>
                <span className="font-semibold">
                  {card.reference} · {card.difficulty}
                </span>
              </div>

              <div className="min-h-[150px] flex flex-col justify-center space-y-3">
                <p className="text-lg sm:text-xl font-extrabold leading-snug">{card.front}</p>
                {!revealed && (
                  <p className="text-xs text-[var(--fg-muted)]">
                    Pausá 5 segundos e intentá explicarlo con tus propias palabras antes de revelar
                    la respuesta.
                  </p>
                )}
              </div>

              <AnimatePresence mode="wait">
                {!revealed ? (
                  <motion.div
                    key="reveal-btn"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, rotateX: 15 }}
                    transition={{ duration: 0.16 }}
                  >
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#14213D] dark:bg-[#7C3AED] text-white font-bold text-sm min-h-12"
                    >
                      <RotateCw className="w-4 h-4" aria-hidden="true" />
                      Revelar respuesta
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="answer-panel"
                    initial={shouldReduceMotion ? false : { opacity: 0, rotateX: -14, y: 6 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-4 pt-4 border-t border-[var(--border-subtle)]"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        Respuesta
                      </p>
                      <p className="text-sm sm:text-base font-semibold leading-relaxed">{card.back}</p>
                      <p className="text-xs text-[var(--fg-secondary)]">
                        <strong>Clave:</strong> {card.briefExplanation}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)]">
                        <strong>Ejemplo:</strong> {card.example}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <p className="text-xs font-bold text-[var(--fg-muted)]">
                        ¿Cómo te fue al intentar recordarlo?
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'no_recorde', label: 'No lo recordaba', cls: 'bg-amber-100 text-amber-950 border-amber-300 dark:bg-amber-950 dark:text-amber-100' },
                          { id: 'me_costo', label: 'Me costó', cls: 'bg-sky-100 text-sky-950 border-sky-300 dark:bg-sky-950 dark:text-sky-100' },
                          { id: 'lo_recorde', label: 'Lo recordé', cls: 'bg-teal-100 text-teal-950 border-teal-300 dark:bg-teal-950 dark:text-teal-100' },
                          { id: 'puedo_explicarlo', label: 'Puedo explicarlo', cls: 'bg-emerald-100 text-emerald-950 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-100' },
                        ].map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => handleRate(r.id as FlashcardRating)}
                            className={`px-3 py-2.5 rounded-xl border text-xs font-bold min-h-11 ${r.cls}`}
                          >
                            {r.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
