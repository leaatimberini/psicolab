'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  Sparkles,
  Link2,
  FileCheck,
  Rocket,
  AlertTriangle,
} from 'lucide-react';
import { getModuleById } from '@/content/modules/modulesData';
import { getConceptsByModule } from '@/content/concepts';
import { useProgress } from '@/features/progress/ProgressContext';
import { MASTERY_META, SOURCE_BADGE_META } from '@/lib/utils';
import { MecanicismoTable } from '@/components/learning/MecanicismoTable';
import { ModuleVideoCapsule } from '@/components/learning/ModuleVideoCapsule';
import type { ModuleId } from '@/types/academic';

const LEVELS = [
  { num: 1, title: 'Explicámelo fácil', icon: Lightbulb },
  { num: 2, title: 'La teoría', icon: BookOpen },
  { num: 3, title: 'Ejemplos', icon: Sparkles },
  { num: 4, title: 'Conexiones', icon: Link2 },
  { num: 5, title: '¿Cómo responder?', icon: FileCheck },
  { num: 6, title: 'Demostrá que entendiste', icon: Rocket },
];

export default function ModuleDetailPage() {
  const params = useParams<{ moduleId: string }>();
  const searchParams = useSearchParams();
  const mod = getModuleById(params.moduleId);
  const concepts = mod ? getConceptsByModule(mod.id as ModuleId) : [];

  const urlConcept = searchParams.get('concepto');
  const initialConceptId =
    urlConcept && concepts.some((c) => c.id === urlConcept)
      ? urlConcept
      : concepts[0]?.id ?? '';
  const [prevUrlConcept, setPrevUrlConcept] = useState<string | null>(urlConcept);
  const [activeConceptId, setActiveConceptId] = useState(initialConceptId);
  const [activeLevel, setActiveLevel] = useState(1);
  const [transferAnswer, setTransferAnswer] = useState('');
  const [showTransferSolution, setShowTransferSolution] = useState(false);
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>({});
  const [savedFeedback, setSavedFeedback] = useState<'mastered' | 'reinforce' | null>(null);

  if (urlConcept !== prevUrlConcept) {
    setPrevUrlConcept(urlConcept);
    if (urlConcept && concepts.some((c) => c.id === urlConcept)) {
      setActiveConceptId(urlConcept);
      setActiveLevel(1);
      setTransferAnswer('');
      setShowTransferSolution(false);
      setCheckedPoints({});
      setSavedFeedback(null);
    }
  }

  const {
    store,
    recordConceptVisit,
    recordPracticeResult,
    toggleFavoriteConcept,
  } = useProgress();

  const activeConcept =
    concepts.find((c) => c.id === activeConceptId) ?? concepts[0];

  useEffect(() => {
    if (activeConcept && mod) {
      recordConceptVisit(activeConcept.id, mod.id, activeLevel);
    }
  }, [activeConcept?.id, activeLevel, mod?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mod || !activeConcept) {
    return (
      <div className="surface-card rounded-2xl p-8 text-center space-y-4">
        <h1 className="text-xl font-extrabold">Módulo no encontrado</h1>
        <Link href="/estudiar" className="text-sm font-bold text-[#7C3AED] underline">
          Volver al listado de módulos
        </Link>
      </div>
    );
  }

  const progress = store.conceptProgress[activeConcept.id];
  const mastery = progress?.mastery ?? 'sin_estudiar';
  const isFav = store.favoriteConceptIds.includes(activeConcept.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/estudiar"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--fg-muted)] hover:text-[var(--fg-primary)] min-h-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Todos los módulos
        </Link>
        <span className="text-xs font-semibold text-[var(--fg-muted)]">
          {mod.pdfPages} · {mod.workTitle}
        </span>
      </div>

      {/* Module Header */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: mod.accentColor }}
          >
            Módulo {mod.number} — {mod.author}
          </span>
          <span className="text-xs text-[var(--fg-muted)]">{mod.bibliographicReference}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{mod.title}</h1>
        <p className="text-sm text-[var(--fg-secondary)]">{mod.summary}</p>

        {mod.commonTraps.length > 0 && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3.5 space-y-1.5">
            <p className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              Trampas frecuentes de parcial en este módulo
            </p>
            <ul className="list-disc pl-5 text-xs text-amber-950 dark:text-amber-100 space-y-1">
              {mod.commonTraps.map((trap) => (
                <li key={trap}>{trap}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Didactic Interactive Video Capsule (100% Free & Offline) */}
      <ModuleVideoCapsule moduleId={mod.id} accentColor={mod.accentColor} />

      {/* Concept Selector Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bloques conceptuales del módulo">
        {concepts.map((c, idx) => {
          const st = store.conceptProgress[c.id]?.mastery ?? 'sin_estudiar';
          const selected = c.id === activeConcept.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveConceptId(c.id);
                setActiveLevel(1);
                setTransferAnswer('');
                setShowTransferSolution(false);
                setCheckedPoints({});
                setSavedFeedback(null);
              }}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors text-left min-h-11 ${
                selected
                  ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED] dark:border-[#7C3AED]'
                  : 'surface-card hover:border-[#7C3AED]'
              }`}
            >
              <span>
                {idx + 1}. {c.title}
              </span>
              <span className="ml-2 opacity-80 font-medium">({MASTERY_META[st].label})</span>
            </button>
          );
        })}
      </div>

      {/* Active Concept 6-Level Explorer */}
      <AnimatePresence mode="wait">
      <motion.section
        key={activeConcept.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="surface-card rounded-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  SOURCE_BADGE_META[activeConcept.sourceType].tone
                }`}
              >
                {SOURCE_BADGE_META[activeConcept.sourceType].label}
              </span>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${MASTERY_META[mastery].colorClass}`}
              >
                {MASTERY_META[mastery].label}
              </span>
              <span className="text-xs text-[var(--fg-muted)]">{activeConcept.pdfReference}</span>
            </div>
            <h2 className="text-xl font-extrabold">{activeConcept.title}</h2>
            {activeConcept.bibliographicNote && (
              <p className="text-xs text-[var(--fg-muted)]">{activeConcept.bibliographicNote}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleFavoriteConcept(activeConcept.id)}
            aria-label={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border min-h-10 ${
              isFav
                ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200'
                : 'border-[var(--border-subtle)]'
            }`}
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            {isFav ? 'Guardado' : 'Favorito'}
          </button>
        </div>

        {/* 6 Depth Level Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {LEVELS.map((lvl) => {
            const Icon = lvl.icon;
            const visited = progress?.levelsVisited.includes(lvl.num);
            const active = activeLevel === lvl.num;
            return (
              <button
                key={lvl.num}
                type="button"
                onClick={() => setActiveLevel(lvl.num)}
                className={`p-2.5 rounded-xl border text-left transition-colors min-h-12 ${
                  active
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'border-[var(--border-subtle)] hover:border-[#7C3AED]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase opacity-80">
                    Nivel {lvl.num}
                  </span>
                  {visited && !active && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  )}
                </div>
                <p className="text-xs font-bold leading-tight mt-0.5 flex items-center gap-1">
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{lvl.title}</span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Level Content */}
        <div className="rounded-2xl bg-[var(--bg-surface-muted)]/60 p-4 sm:p-5 overflow-hidden">
          <AnimatePresence mode="wait">
          <motion.div
            key={`${activeConcept.id}-lvl-${activeLevel}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="space-y-4"
          >
          {activeLevel === 1 && (
            <div className="space-y-2">
              <h3 className="font-extrabold text-base">Nivel 1 — Explicámelo fácil</h3>
              <p className="text-sm sm:text-base leading-relaxed">{activeConcept.level1Simple}</p>
            </div>
          )}

          {activeLevel === 2 && (
            <div className="space-y-2">
              <h3 className="font-extrabold text-base">Nivel 2 — Ahora entendamos la teoría</h3>
              <p className="text-sm sm:text-base leading-relaxed">{activeConcept.level2Academic}</p>
            </div>
          )}

          {activeLevel === 3 && (
            <div className="space-y-3">
              <h3 className="font-extrabold text-base">Nivel 3 — Veamos ejemplos concretos</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {activeConcept.level3Examples.map((ex, i) => (
                  <div key={i} className="surface-card rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                        {ex.context}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          SOURCE_BADGE_META[ex.sourceType].tone
                        }`}
                      >
                        {SOURCE_BADGE_META[ex.sourceType].label}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed">{ex.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeLevel === 4 && (
            <div className="space-y-3">
              <h3 className="font-extrabold text-base">Nivel 4 — Conectemos los conceptos</h3>
              <div className="space-y-3">
                {activeConcept.level4Connections.map((conn, i) => (
                  <div key={i} className="surface-card rounded-xl p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-sm">
                        {conn.targetLabel} ({conn.author})
                      </p>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200">
                        {conn.relationType === 'influencia_documentada'
                          ? 'Influencia documentada'
                          : conn.relationType === 'diferencia_teorica'
                          ? 'Diferencia teórica'
                          : 'Relación pedagógica'}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--fg-secondary)]">{conn.explanation}</p>
                    {conn.targetModuleId && (
                      <Link
                        href={`/estudiar/${conn.targetModuleId}${
                          conn.targetConceptId ? `?concepto=${conn.targetConceptId}` : ''
                        }`}
                        className="inline-block text-xs font-bold text-[#7C3AED] hover:underline pt-1"
                      >
                        Ir a ese concepto →
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeLevel === 5 && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-base">Nivel 5 — ¿Cómo lo respondo en el parcial?</h3>
              <div className="surface-card rounded-xl p-4 space-y-3">
                <p className="text-xs font-bold uppercase text-[#7C3AED]">Posible consigna</p>
                <p className="font-bold text-sm">{activeConcept.level5ExamGuide.question}</p>
                <div>
                  <p className="text-xs font-bold text-[var(--fg-muted)]">Respuesta breve:</p>
                  <p className="text-sm mt-1">{activeConcept.level5ExamGuide.shortAnswer}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--fg-muted)]">Respuesta académica desarrollada:</p>
                  <p className="text-sm mt-1 leading-relaxed">
                    {activeConcept.level5ExamGuide.fullAnswer}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeConcept.level5ExamGuide.keyConcepts.map((kc) => (
                    <span
                      key={kc}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                    >
                      ✓ {kc}
                    </span>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div>
                    <p className="font-bold mb-1">Criterios orientativos:</p>
                    <ul className="list-disc pl-4 space-y-1 text-[var(--fg-secondary)]">
                      {activeConcept.level5ExamGuide.rubricCriteria.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold mb-1 text-amber-700 dark:text-amber-300">
                      Errores frecuentes a evitar:
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-[var(--fg-secondary)]">
                      {activeConcept.level5ExamGuide.commonMistakes.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {activeConcept.level5ExamGuide.structureTips.length > 0 && (
                  <div className="rounded-xl bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-900 p-3 text-xs space-y-1.5">
                    <p className="font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                      Consejos de estructura para el parcial:
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-[var(--fg-secondary)]">
                      {activeConcept.level5ExamGuide.structureTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeLevel === 6 && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-base">
                Nivel 6 — Demostrá que lo entendiste (Transferencia / Técnica Feynman)
              </h3>
              <div className="surface-card rounded-xl p-4 space-y-3">
                <p className="text-sm font-medium">{activeConcept.level6Transfer.scenario}</p>
                <p className="text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                  {activeConcept.level6Transfer.prompt}
                </p>
                <label className="block">
                  <span className="sr-only">Tu explicación con tus propias palabras</span>
                  <textarea
                    value={transferAnswer}
                    onChange={(e) => setTransferAnswer(e.target.value)}
                    rows={4}
                    placeholder="Explicá con tus palabras por qué corresponde este concepto y en qué se diferencia de otros similares..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-sm"
                  />
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTransferSolution(true)}
                    className="px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11"
                  >
                    Comparar con respuesta orientativa
                  </button>
                </div>

                {showTransferSolution && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4 space-y-3 text-sm"
                  >
                    <p>
                      <strong>Razonamiento esperado:</strong>{' '}
                      {activeConcept.level6Transfer.expectedReasoning}
                    </p>
                    <p>
                      <strong>Atención a la diferencia:</strong>{' '}
                      {activeConcept.level6Transfer.distinguishFrom}
                    </p>
                    {activeConcept.level6Transfer.selfCheckPoints.length > 0 && (
                      <div className="rounded-xl bg-[var(--bg-surface)] border border-emerald-200 dark:border-emerald-800 p-3 space-y-2 text-xs">
                        <p className="font-bold text-emerald-900 dark:text-emerald-200">
                          Autochequeo antes de calificarte:
                        </p>
                        <div className="space-y-1.5">
                          {activeConcept.level6Transfer.selfCheckPoints.map((pt, idx) => {
                            const pointKey = `${activeConcept.id}-chk-${idx}`;
                            const isChecked = Boolean(checkedPoints[pointKey]);
                            return (
                              <label
                                key={pointKey}
                                className="flex items-start gap-2 cursor-pointer select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={(e) =>
                                    setCheckedPoints((prev) => ({
                                      ...prev,
                                      [pointKey]: e.target.checked,
                                    }))
                                  }
                                  className="mt-0.5 rounded border-emerald-400 text-[#7C3AED] focus:ring-[#7C3AED]"
                                />
                                <span
                                  className={
                                    isChecked
                                      ? 'line-through text-[var(--fg-muted)]'
                                      : 'text-[var(--fg-primary)]'
                                  }
                                >
                                  {pt}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          recordPracticeResult({
                            questionId: `transfer-${activeConcept.id}`,
                            conceptId: activeConcept.id,
                            moduleId: mod.id,
                            isCorrect: true,
                            isApplicationOrIntegration: true,
                            confidence: 4,
                          });
                          setSavedFeedback('mastered');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold min-h-10 transition-colors"
                      >
                        ✓ Lo pude aplicar y distinguir bien
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          recordPracticeResult({
                            questionId: `transfer-${activeConcept.id}`,
                            conceptId: activeConcept.id,
                            moduleId: mod.id,
                            isCorrect: false,
                            isApplicationOrIntegration: true,
                            confidence: 2,
                          });
                          setSavedFeedback('reinforce');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold min-h-10 transition-colors"
                      >
                        Todavía necesito reforzarlo
                      </button>
                    </div>
                    {savedFeedback && (
                      <motion.div
                        role="status"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`rounded-lg px-3 py-2 text-xs font-bold flex items-center gap-2 ${
                          savedFeedback === 'mastered'
                            ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-100'
                            : 'bg-amber-100 text-amber-950 dark:bg-amber-900/60 dark:text-amber-100'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {savedFeedback === 'mastered'
                            ? '¡Registrado! Sumaste +15 XP y actualizamos tu progreso hacia Comprendido.'
                            : '¡Registrado! Marcamos este concepto para refuerzo adaptativo y sumaste +5 XP por tu práctica.'}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          )}
          </motion.div>
          </AnimatePresence>
        </div>

        {/* Stepper Footer */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={activeLevel <= 1}
            onClick={() => setActiveLevel((l) => Math.max(1, l - 1))}
            className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold disabled:opacity-40 min-h-10"
          >
            ← Nivel anterior
          </button>
          <button
            type="button"
            disabled={activeLevel >= 6}
            onClick={() => setActiveLevel((l) => Math.min(6, l + 1))}
            className="px-4 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-bold disabled:opacity-40 min-h-10"
          >
            Siguiente nivel →
          </button>
        </div>
      </motion.section>
      </AnimatePresence>

      {/* Interactive Mecanicismo vs. Organicismo Table inside Module 4 */}
      {mod.id === 'm4-pozo-cognitivas' && <MecanicismoTable />}
    </div>
  );
}
