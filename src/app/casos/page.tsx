'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SearchCode, Eye, EyeOff, Info, FilterX } from 'lucide-react';
import { CASE_STUDIES } from '@/content/cases/casesData';
import { MODULES } from '@/content/modules/modulesData';
import { SOURCE_BADGE_META } from '@/lib/utils';

export default function CasosPage() {
  const shouldReduceMotion = useReducedMotion();
  const [moduleFilter, setModuleFilter] = useState<string>('todos');
  const [typeFilter, setTypeFilter] = useState<'todos' | 'real' | 'hipotetico'>('todos');
  const [selectedId, setSelectedId] = useState(CASE_STUDIES[0].id);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return CASE_STUDIES.filter((c) => {
      if (moduleFilter !== 'todos' && c.moduleId !== moduleFilter) return false;
      if (typeFilter === 'real' && !c.isRealCase) return false;
      if (typeFilter === 'hipotetico' && c.isRealCase) return false;
      return true;
    });
  }, [moduleFilter, typeFilter]);

  const activeCase = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const clearFilters = () => {
    setModuleFilter('todos');
    setTypeFilter('todos');
    setRevealedAnswers({});
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Detective de la Psicología — 25 Casos
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Analizá situaciones reales e hipotéticas con lupa teórica
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Practicá transferencia conceptual aplicando a Morin, Chamorro, Pozo, Colombo,
          Klimovsky/Kuhn y Wertsch. Cada caso distingue explícitamente si es una situación
          hipotética original o un caso/estudio documentado.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <label className="flex items-center gap-2 text-xs font-bold">
          <span>Módulo:</span>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs"
          >
            <option value="todos">Todos los módulos ({CASE_STUDIES.length})</option>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                M{m.number} — {m.author}
              </option>
            ))}
          </select>
        </label>

        <div className="flex gap-1.5">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'real', label: 'Documentados' },
            { id: 'hipotetico', label: 'Hipotéticos' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTypeFilter(t.id as 'todos' | 'real' | 'hipotetico')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border min-h-10 ${
                typeFilter === t.id
                  ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED]'
                  : 'surface-card'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {!activeCase ? (
        <section className="surface-card rounded-2xl p-8 text-center space-y-3">
          <FilterX className="w-8 h-8 text-amber-500 mx-auto" aria-hidden="true" />
          <h2 className="text-base font-extrabold">
            No hay casos que coincidan con los filtros seleccionados
          </h2>
          <p className="text-xs text-[var(--fg-secondary)] max-w-md mx-auto">
            Algunos módulos contienen únicamente situaciones hipotéticas o viceversa. Probá ampliar
            el tipo de caso o restablecer los filtros.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-10"
          >
            Limpiar filtros
          </button>
        </section>
      ) : (
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Case List */}
          <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {filtered.map((c) => {
              const selected = c.id === activeCase.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(c.id);
                    setRevealedAnswers({});
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-colors space-y-1 ${
                    selected
                      ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED]'
                      : 'surface-card hover:border-[#7C3AED]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold opacity-80">{c.category}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15">
                      {c.isRealCase ? 'Documentado' : 'Hipotético'}
                    </span>
                  </div>
                  <p className="font-bold text-sm">{c.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Case Detail */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.section
                key={activeCase.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="surface-card rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        SOURCE_BADGE_META[activeCase.sourceType].tone
                      }`}
                    >
                      {SOURCE_BADGE_META[activeCase.sourceType].label}
                    </span>
                    <span className="text-xs font-semibold text-[var(--fg-muted)]">
                      {activeCase.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <SearchCode className="w-5 h-5 text-[#7C3AED] shrink-0" aria-hidden="true" />
                    {activeCase.title}
                  </h2>
                </div>

                <div className="rounded-2xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base leading-relaxed">
                  {activeCase.scenario}
                </div>

                {activeCase.isRealCase && activeCase.provenance && (
                  <div className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/30 p-3.5 text-xs space-y-1">
                    <p className="font-bold flex items-center gap-1.5 text-teal-900 dark:text-teal-200">
                      <Info className="w-4 h-4" aria-hidden="true" />
                      Procedencia y límites del caso documentado
                    </p>
                    <p>{activeCase.provenance}</p>
                    {activeCase.limits && (
                      <p className="text-[var(--fg-muted)]">
                        <strong>Límites:</strong> {activeCase.limits}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="font-extrabold text-sm">Preguntas de análisis teórico</h3>
                  {activeCase.guidingQuestions.map((gq, idx) => {
                    const key = `${activeCase.id}-${idx}`;
                    const open = !!revealedAnswers[key];
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-[var(--border-subtle)] p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[11px] font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                              Lente: {gq.authorLens}
                            </span>
                            <p className="font-bold text-sm mt-0.5">{gq.question}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }))
                            }
                            aria-expanded={open}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-bold shrink-0 min-h-9"
                          >
                            {open ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" /> Ocultar
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" aria-hidden="true" /> Ver análisis
                              </>
                            )}
                          </button>
                        </div>
                        <AnimatePresence>
                          {open && (
                            <motion.p
                              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.18 }}
                              className="text-sm text-[var(--fg-secondary)] pt-2 border-t border-[var(--border-subtle)] overflow-hidden"
                            >
                              {gq.modelAnalysis}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activeCase.keyConcepts.map((kc) => (
                    <span
                      key={kc}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--bg-surface-muted)]"
                    >
                      {kc}
                    </span>
                  ))}
                </div>
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
