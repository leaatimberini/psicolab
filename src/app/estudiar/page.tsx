'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Clock, Layers } from 'lucide-react';
import { MODULES } from '@/content/modules/modulesData';
import { ALL_CONCEPTS } from '@/content/concepts';
import { useProgress } from '@/features/progress/ProgressContext';
import { MASTERY_META } from '@/lib/utils';

export default function EstudiarIndexPage() {
  const { store, hydrated } = useProgress();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
          Programa Obligatorio — 7 Bloques + Integración
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Módulos de Teorías y Sistemas Psicológicos II
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Cada concepto se estudia en 6 niveles progresivos: explicación fácil, desarrollo
          académico, ejemplos concretos, conexiones entre autores, guía de respuesta para el
          parcial y desafío de transferencia.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: idx * 0.04, ease: 'easeOut' }}
            >
              <Link
                href={`/estudiar/${mod.id}`}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#7C3AED] transition-colors group h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: mod.accentColor }}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Módulo {mod.number}
                    </span>
                    <span className="text-xs font-semibold text-[var(--fg-muted)]">
                      {mod.pdfPages}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-extrabold group-hover:text-[#7C3AED] transition-colors">
                      {mod.author}
                    </h2>
                    <p className="text-sm font-semibold text-[var(--fg-secondary)]">
                      {mod.title}
                    </p>
                  </div>

                  <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                    {mod.shortDescription}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      {concepts.length} bloques en 6 niveles
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />~{mod.estimatedMinutes} min
                    </span>
                    <span className="font-bold text-[var(--fg-primary)]">
                      {hydrated ? `${avg}%` : '0%'}
                    </span>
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
                  <div className="flex items-center justify-end text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                    Abrir módulo <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
