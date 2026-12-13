'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MECANICISMO_ORGANICISMO_TABLE } from '@/content/references/glossaryAndMap';
import { CheckCircle2, Eye, EyeOff, HelpCircle } from 'lucide-react';

export function MecanicismoTable() {
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [selectedRow, setSelectedRow] = useState<number>(0);

  const allRevealed =
    MECANICISMO_ORGANICISMO_TABLE.length > 0 &&
    MECANICISMO_ORGANICISMO_TABLE.every((_, idx) => Boolean(revealed[idx]));

  const toggleAllRevealed = () => {
    if (allRevealed) {
      setRevealed({});
    } else {
      const next: Record<number, boolean> = {};
      MECANICISMO_ORGANICISMO_TABLE.forEach((_, idx) => {
        next[idx] = true;
      });
      setRevealed(next);
    }
  };

  return (
    <div className="surface-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B82F6]">
            Herramienta interactiva — Tabla PDF pág. 5 (Pozo)
          </span>
          <h3 className="text-lg font-extrabold">
            Mecanicismo vs. Organicismo en Psicología Cognitiva
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {quizMode && (
            <button
              type="button"
              onClick={toggleAllRevealed}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[#7C3AED] min-h-10 transition-colors"
            >
              {allRevealed ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  Ocultar todas
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Revelar todas
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setQuizMode((q) => !q);
              setRevealed({});
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border-subtle)] hover:border-[#7C3AED] min-h-10"
          >
            {quizMode ? (
              <>
                <Eye className="w-4 h-4" aria-hidden="true" />
                Modo lectura completa
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                Activar modo autoevaluación (ocultar celdas)
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
          <thead>
            <tr className="border-b border-[var(--border-subtle)]">
              <th className="py-2.5 pr-3 font-bold">Dimensión</th>
              <th className="py-2.5 px-3 font-bold text-amber-800 dark:text-amber-300">
                Mecanicismo (Asociacionismo / Proc. de Información)
              </th>
              <th className="py-2.5 pl-3 font-bold text-emerald-800 dark:text-emerald-300">
                Organicismo (Estructuralismo / Constructivismo)
              </th>
            </tr>
          </thead>
          <tbody>
            {MECANICISMO_ORGANICISMO_TABLE.map((row, idx) => {
              const isHidden = quizMode && !revealed[idx];
              const isSelected = selectedRow === idx;
              return (
                <tr
                  key={row.dimension}
                  onClick={() => setSelectedRow(idx)}
                  className={`border-b border-[var(--border-subtle)] cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#7C3AED]/5' : 'hover:bg-[var(--bg-surface-muted)]/60'
                  }`}
                >
                  <td className="py-3 pr-3 font-bold">{row.dimension}</td>
                  <td className="py-3 px-3">
                    <AnimatePresence mode="wait" initial={false}>
                      {isHidden ? (
                        <motion.button
                          key="hidden-btn"
                          type="button"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setRevealed((prev) => ({ ...prev, [idx]: true }));
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-xs font-semibold hover:bg-[#7C3AED]/15"
                        >
                          Intentá recordarlo → Revelar
                        </motion.button>
                      ) : (
                        <motion.span
                          key="revealed-mec"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="inline-block"
                        >
                          {row.mecanicismo}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </td>
                  <td className="py-3 pl-3">
                    <AnimatePresence mode="wait" initial={false}>
                      {isHidden ? (
                        <motion.span
                          key="hidden-org"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="text-[var(--fg-muted)] italic inline-block"
                        >
                          Oculto
                        </motion.span>
                      ) : (
                        <motion.span
                          key="revealed-org"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="inline-block"
                        >
                          {row.organicismo}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 flex items-start gap-2.5 text-xs">
        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold">
            Ejemplo aplicado ({MECANICISMO_ORGANICISMO_TABLE[selectedRow].dimension}):
          </p>
          <p className="text-[var(--fg-secondary)]">
            {MECANICISMO_ORGANICISMO_TABLE[selectedRow].example}
          </p>
        </div>
      </div>
    </div>
  );
}
