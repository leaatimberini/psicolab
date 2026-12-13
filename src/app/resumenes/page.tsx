'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Printer, Search, Bookmark, Clock, BookOpen } from 'lucide-react';
import { MODULES } from '@/content/modules/modulesData';
import { GLOSSARY_ENTRIES, TIMELINE_MILESTONES } from '@/content/references/glossaryAndMap';
import { MecanicismoTable } from '@/components/learning/MecanicismoTable';
import { useProgress } from '@/features/progress/ProgressContext';

export default function ResumenesPage() {
  const { store, toggleFavoriteSummary } = useProgress();
  const shouldReduceMotion = useReducedMotion();
  const [tab, setTab] = useState<'resumenes' | 'glosario' | 'cuadros' | 'linea'>('resumenes');
  const [search, setSearch] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter((g) =>
      `${g.term} ${g.author} ${g.simpleDefinition} ${g.academicDefinition}`
        .toLowerCase()
        .includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
            Biblioteca de Resúmenes y Consulta Rápida
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Resúmenes, Glosario, Cuadros y Línea de Tiempo
          </h1>
          <p className="text-sm text-[var(--fg-secondary)]">
            Conserva el vocabulario universitario original acompañado de explicaciones claras y
            versión imprimible / PDF desde tu navegador.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11 self-start"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          Imprimir / Exportar PDF
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 no-print" role="tablist" aria-label="Secciones de la biblioteca">
        {[
          { id: 'resumenes', label: 'Resumen por módulo (1–8)' },
          { id: 'glosario', label: `Glosario académico (${GLOSSARY_ENTRIES.length})` },
          { id: 'cuadros', label: 'Cuadros comparativos' },
          { id: 'linea', label: 'Línea de tiempo' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold min-h-10 transition-colors ${
              tab === t.id ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'resumenes' && (
          <motion.div
            key="resumenes"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {MODULES.map((mod) => {
              const isFav = store.favoriteSummaryIds.includes(mod.id);
              return (
                <article key={mod.id} className="surface-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-[#7C3AED]">
                        Módulo {mod.number} · {mod.pdfPages}
                      </span>
                      <h2 className="text-lg font-extrabold">
                        {mod.author} — {mod.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteSummary(mod.id)}
                      aria-label={isFav ? 'Quitar resumen de favoritos' : 'Guardar resumen en favoritos'}
                      className={`no-print inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-bold min-h-9 ${
                        isFav ? 'bg-amber-100 text-amber-900 border-amber-400' : 'surface-card'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                      {isFav ? 'Guardado' : 'Guardar'}
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed">{mod.summary}</p>
                  <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3 text-xs space-y-1">
                    <p className="font-bold">Errores frecuentes a evitar:</p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[var(--fg-secondary)]">
                      {mod.commonTraps.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)]">{mod.bibliographicReference}</p>
                </article>
              );
            })}
          </motion.div>
        )}

        {tab === 'glosario' && (
          <motion.div
            key="glosario"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="relative no-print">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar término, autor o definición..."
                aria-label="Buscar en el glosario académico"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {filteredGlossary.map((g) => (
                <div key={g.term} className="surface-card rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-sm flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
                      {g.term}
                    </h3>
                    <span className="text-[11px] font-semibold text-[var(--fg-muted)]">
                      {g.author}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--fg-secondary)]">
                    <strong>Fácil:</strong> {g.simpleDefinition}
                  </p>
                  <p className="text-xs">
                    <strong>Académico:</strong> {g.academicDefinition}
                  </p>
                  {g.pdfNote && (
                    <p className="text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                      Nota: {g.pdfNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'cuadros' && (
          <motion.div
            key="cuadros"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-5"
          >
            <MecanicismoTable />
            <div className="surface-card rounded-2xl p-5 space-y-3">
              <h3 className="font-extrabold text-base">
                Cuadro rápido: FPE vs. FPS Rudimentarias vs. FPS Avanzadas (Wertsch)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)]">
                      <th className="py-2 pr-3 font-bold">Tipo</th>
                      <th className="py-2 px-3 font-bold">Origen</th>
                      <th className="py-2 px-3 font-bold">Adquisición / Rasgos</th>
                      <th className="py-2 pl-3 font-bold">Ejemplo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--border-subtle)]">
                      <td className="py-2.5 pr-3 font-bold">FPE</td>
                      <td className="py-2.5 px-3">Biológico (línea natural)</td>
                      <td className="py-2.5 px-3">Inmediatas, control del entorno, compartidas con otras especies</td>
                      <td className="py-2.5 pl-3">Atención refleja ante ruido</td>
                    </tr>
                    <tr className="border-b border-[var(--border-subtle)]">
                      <td className="py-2.5 pr-3 font-bold">FPS Rudimentarias</td>
                      <td className="py-2.5 px-3">Social (línea cultural)</td>
                      <td className="py-2.5 px-3">Espontáneas en vida cotidiana por inmersión social</td>
                      <td className="py-2.5 pl-3">Habla oral</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-bold">FPS Avanzadas</td>
                      <td className="py-2.5 px-3">Social (línea cultural)</td>
                      <td className="py-2.5 px-3">Instituciones de escolarización formal, descontextualización</td>
                      <td className="py-2.5 pl-3">Lectoescritura, conceptos científicos</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {tab === 'linea' && (
          <motion.div
            key="linea"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="space-y-3"
          >
            {TIMELINE_MILESTONES.map((item) => (
              <div key={item.year + item.title} className="surface-card rounded-2xl p-4 flex gap-4">
                <div className="shrink-0 w-24 text-xs font-extrabold text-[#7C3AED] dark:text-[#A78BFA] flex items-start gap-1 pt-0.5">
                  <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  {item.year}
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-sm">{item.title}</h3>
                  <p className="text-xs text-[var(--fg-secondary)]">{item.summary}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
