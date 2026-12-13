'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Download,
  Upload,
  Trash2,
  Sliders,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Info,
} from 'lucide-react';
import { useProgress } from '@/features/progress/ProgressContext';
import { exportProgressJSON } from '@/features/progress/storage';
import { ALL_CONCEPTS } from '@/content/concepts';
import { ALL_MCQ_QUESTIONS, TRUE_FALSE_QUESTIONS } from '@/content/questions';
import { formatDateAR, MASTERY_META } from '@/lib/utils';
import type { FontScale, ThemeMode } from '@/types/learning';

const ACHIEVEMENT_LABELS: Record<string, { title: string; desc: string }> = {
  primer_paso: { title: 'Primer paso', desc: 'Exploraste tu primer concepto del programa.' },
  explorador_10: { title: 'Explorador activo', desc: 'Recorriste al menos 10 bloques conceptuales.' },
  primera_historia: { title: 'Primera PsicoHistoria', desc: 'Completaste una historieta interactiva.' },
  lector_completo: { title: 'Colección completa', desc: 'Completaste las 6 PsicoHistorias.' },
  cientifico_en_practica: { title: 'Laboratorio en marcha', desc: 'Completaste 3 experiencias de PsicoLab.' },
  primer_simulacro: { title: 'Primer simulacro', desc: 'Rendiste tu primer parcial de práctica.' },
  simulacro_destacado: { title: 'Simulacro destacado', desc: 'Superaste el 80% de aciertos en un simulacro.' },
  memoria_activa: { title: 'Memoria activa', desc: 'Repasaste al menos 15 flashcards espaciadas.' },
};

export default function ProgresoPage() {
  const { store, updatePreferences, importBackup, resetProgress } = useProgress();
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const mistakeEntries = useMemo(() => {
    const questionTextMap = new Map<string, string>([
      ...ALL_MCQ_QUESTIONS.map((q) => [q.id, q.prompt] as const),
      ...TRUE_FALSE_QUESTIONS.map((q) => [q.id, q.statement] as const),
    ]);
    return Object.values(store.mistakes)
      .sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.wrongCount - a.wrongCount)
      .map((m) => ({
        ...m,
        conceptTitle: ALL_CONCEPTS.find((c) => c.id === m.conceptId)?.title ?? m.conceptId,
        questionText: questionTextMap.get(m.questionId),
      }));
  }, [store.mistakes]);

  const handleExport = () => {
    const json = exportProgressJSON(store);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `psicolab-ii-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const file = inputEl.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importBackup(String(reader.result ?? ''));
      setImportStatus(
        result.ok
          ? '✓ Respaldo importado y validado correctamente.'
          : `✗ ${result.error ?? 'Error al importar.'}`
      );
    };
    reader.readAsText(file);
    inputEl.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
          Progreso, Accesibilidad y Respaldo Local
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Tu evolución y configuración personal
        </h1>
      </div>

      {/* Preferences & Accessibility */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
          Preferencias visuales, accesibilidad y parcial
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <label className="space-y-1.5 font-bold">
            <span>Tu nombre (opcional, solo local)</span>
            <input
              type="text"
              maxLength={60}
              value={store.preferences.studentName}
              onChange={(e) => updatePreferences({ studentName: e.target.value })}
              placeholder="Ej. Sofía"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
          </label>

          <label className="space-y-1.5 font-bold">
            <span>Fecha del parcial</span>
            <input
              type="date"
              value={store.preferences.examDateISO ? store.preferences.examDateISO.slice(0, 10) : ''}
              onChange={(e) =>
                updatePreferences({
                  examDateISO: e.target.value
                    ? new Date(`${e.target.value}T09:00:00`).toISOString()
                    : null,
                })
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
          </label>

          <div className="space-y-1.5 font-bold">
            <span>Tema visual</span>
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'light', label: 'Claro' },
                { id: 'dark', label: 'Oscuro' },
                { id: 'reading', label: 'Lectura' },
              ] as { id: ThemeMode; label: string }[]).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => updatePreferences({ theme: t.id })}
                  className={`py-2 rounded-xl border font-bold min-h-10 ${
                    store.preferences.theme === t.id
                      ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]'
                      : 'surface-card'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 font-bold">
            <span>Tamaño de texto</span>
            <div className="grid grid-cols-4 gap-2">
              {([
                { id: 'sm', label: 'A-' },
                { id: 'md', label: 'Normal' },
                { id: 'lg', label: 'A+' },
                { id: 'xl', label: 'A++' },
              ] as { id: FontScale; label: string }[]).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => updatePreferences({ fontScale: s.id })}
                  className={`py-2 rounded-xl border font-bold min-h-10 ${
                    store.preferences.fontScale === s.id
                      ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]'
                      : 'surface-card'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 font-bold min-h-10 cursor-pointer">
            <input
              type="checkbox"
              checked={store.preferences.reducedMotion}
              onChange={(e) => updatePreferences({ reducedMotion: e.target.checked })}
            />
            Desactivar / reducir animaciones
          </label>

          <label className="inline-flex items-center gap-2 font-bold min-h-10 cursor-pointer">
            <input
              type="checkbox"
              checked={store.preferences.focusMode}
              onChange={(e) => updatePreferences({ focusMode: e.target.checked })}
            />
            Modo concentración (oculta barras laterales)
          </label>
        </div>
      </section>

      {/* Mastery Table */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <h2 className="text-lg font-extrabold">Estado de dominio por concepto</h2>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {ALL_CONCEPTS.map((c) => {
            const p = store.conceptProgress[c.id];
            const mastery = p?.mastery ?? 'sin_estudiar';
            return (
              <div
                key={c.id}
                className="rounded-xl border border-[var(--border-subtle)] p-3 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold truncate">{c.title}</p>
                  <p className="text-[11px] text-[var(--fg-muted)]">
                    {c.author} · {p ? `${p.correct}/${p.attempts} aciertos` : 'Sin intentos'}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full ${MASTERY_META[mastery].colorClass}`}
                >
                  {MASTERY_META[mastery].label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preguntas a reforzar (from store.mistakes) */}
      <section className="surface-card rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-[#0D9488]" aria-hidden="true" />
            Preguntas a reforzar ({mistakeEntries.length})
          </h2>
          <Link
            href="/practicar"
            className="text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
          >
            Ir a practicar →
          </Link>
        </div>
        {mistakeEntries.length === 0 ? (
          <p className="text-xs text-[var(--fg-muted)]">
            No tenés errores pendientes registrados. Cada vez que falles una pregunta en juegos o
            simulacros aparecerá aquí con enlace directo a su concepto para reforzarlo.
          </p>
        ) : (
          <div className="space-y-2.5">
            {mistakeEntries.map((m) => (
              <div
                key={m.questionId}
                className="rounded-xl border border-[var(--border-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        m.resolved
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                      }`}
                    >
                      {m.resolved ? 'Resuelto en práctica' : `A reforzar (${m.wrongCount} error/es)`}
                    </span>
                    <span className="font-bold text-[var(--fg-primary)]">{m.conceptTitle}</span>
                  </div>
                  {m.questionText && (
                    <p className="text-[var(--fg-secondary)] line-clamp-2">{m.questionText}</p>
                  )}
                  <p className="text-[11px] text-[var(--fg-muted)]">
                    Último registro: {formatDateAR(m.lastMissedAt)}
                  </p>
                </div>
                <Link
                  href={`/estudiar/${m.moduleId}?concepto=${m.conceptId}`}
                  className="shrink-0 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white font-bold min-h-9"
                >
                  Repasar concepto →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Achievements & Exam History */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="surface-card rounded-2xl p-5 space-y-3">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" aria-hidden="true" />
            Logros desbloqueados ({store.achievements.length}/{Object.keys(ACHIEVEMENT_LABELS).length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {Object.entries(ACHIEVEMENT_LABELS).map(([id, meta]) => {
              const unlocked = store.achievements.includes(id);
              return (
                <div
                  key={id}
                  className={`p-3 rounded-xl border text-xs ${
                    unlocked
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'border-[var(--border-subtle)] opacity-60'
                  }`}
                >
                  <p className="font-bold flex items-center gap-1">
                    {unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />}
                    {meta.title}
                  </p>
                  <p className="text-[11px] text-[var(--fg-muted)] mt-0.5">{meta.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="surface-card rounded-2xl p-5 space-y-3">
          <h2 className="text-lg font-extrabold">Historial de simulacros ({store.examHistory.length})</h2>
          {store.examHistory.length === 0 ? (
            <p className="text-xs text-[var(--fg-muted)]">
              Todavía no entregaste ningún simulacro. Cuando completes uno aparecerá aquí con tu
              porcentaje y fecha.
            </p>
          ) : (
            <div className="space-y-2">
              {store.examHistory.map((ex) => (
                <div
                  key={ex.id}
                  className="p-3 rounded-xl border border-[var(--border-subtle)] flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold">{ex.title}</p>
                    <p className="text-[11px] text-[var(--fg-muted)]">
                      {formatDateAR(ex.completedAt)} · {ex.correctCount}/{ex.totalQuestions}
                    </p>
                  </div>
                  <span className="text-base font-extrabold text-[#7C3AED]">{ex.percentage}%</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Backup, Storage Disclaimer & Reset */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <h2 className="text-lg font-extrabold">Respaldo y datos locales</h2>
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3.5 text-xs flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Tu progreso se guarda localmente en este navegador (localStorage + copia en IndexedDB).
            Borrar los datos del navegador puede eliminarlo y no existe sincronización automática
            entre dispositivos. Exportá tu respaldo JSON cuando quieras conservar una copia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Exportar progreso (JSON)
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-11 cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            Importar respaldo (JSON)
            <input
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-300 text-rose-700 dark:text-rose-300 text-xs font-bold min-h-11"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              Reiniciar progreso
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setImportStatus('Progreso reiniciado.');
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold min-h-10"
              >
                Confirmar reinicio total
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
        {importStatus && <p className="text-xs font-bold">{importStatus}</p>}
      </section>

      {/* About & Credits */}
      <section className="surface-card rounded-2xl p-5 space-y-2 text-xs">
        <h2 className="text-base font-extrabold flex items-center gap-2">
          <Info className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
          Acerca de PsicoLab II y Créditos
        </h2>
        <p className="text-[var(--fg-secondary)] leading-relaxed">
          PsicoLab II es una herramienta independiente de apoyo al estudio (no oficial UAI) basada
          en el corpus verificado del apunte de <em>Teorías y Sistemas Psicológicos II</em>.
        </p>
        <p className="font-semibold">
          Creado por Leandro Emanuel Timberini (
          <a
            href="https://instagram.com/leaa.emanuel"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#7C3AED] dark:text-[#2DD4BF] hover:underline"
          >
            @leaa.emanuel
          </a>{' '}
          en Instagram).
        </p>
      </section>
    </div>
  );
}
