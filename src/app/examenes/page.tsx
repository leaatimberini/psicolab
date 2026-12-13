'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ClipboardCheck,
  Clock,
  Flag,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_MCQ_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  ALL_OPEN_QUESTIONS,
  EXAM_TEMPLATES,
} from '@/content/questions';
import { MODULES } from '@/content/modules/modulesData';
import { useProgress } from '@/features/progress/ProgressContext';
import { deterministicShuffle } from '@/lib/utils';
import type {
  ExamTemplate,
  MCQQuestion,
  TrueFalseQuestion,
  OpenQuestion,
  ModuleId,
} from '@/types/academic';

type ExamItem = MCQQuestion | TrueFalseQuestion | OpenQuestion;

export default function ExamenesPage() {
  const { store, saveExamDraft, recordExamAttempt, recordPracticeResult } = useProgress();

  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');
  const [selectedTemplate, setSelectedTemplate] = useState<ExamTemplate>(EXAM_TEMPLATES[0]);
  const [evaluationMode, setEvaluationMode] = useState<'examen' | 'practica'>('examen');
  const [customModules, setCustomModules] = useState<ModuleId[]>(EXAM_TEMPLATES[0].moduleIds);
  const [passThreshold, setPassThreshold] = useState(60);
  const [timed, setTimed] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [startedAt, setStartedAt] = useState<number>(0);

  const [questions, setQuestions] = useState<ExamItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | boolean | string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Timer tick
  useEffect(() => {
    if (phase !== 'running' || !timed) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timed]);

  const startExam = (tpl: ExamTemplate, modulesOverride?: ModuleId[]) => {
    const mods = modulesOverride && modulesOverride.length > 0 ? modulesOverride : tpl.moduleIds;
    const nowTs = new Date().getTime();
    const seed = nowTs % 100000;

    const mcqs = deterministicShuffle(
      ALL_MCQ_QUESTIONS.filter((q) => mods.includes(q.moduleId)),
      seed
    ).slice(0, tpl.mcqCount);

    const tfs = deterministicShuffle(
      TRUE_FALSE_QUESTIONS.filter((q) => mods.includes(q.moduleId)),
      seed + 11
    ).slice(0, tpl.tfCount);

    const openPool =
      tpl.mode === 'oral'
        ? ALL_OPEN_QUESTIONS.filter((q) => q.kind === 'oral' && mods.includes(q.moduleId))
        : tpl.mode === 'integrador'
        ? ALL_OPEN_QUESTIONS.filter((q) => q.kind === 'author_relation')
        : ALL_OPEN_QUESTIONS.filter((q) => q.kind === 'development' && mods.includes(q.moduleId));

    const opens = deterministicShuffle(openPool, seed + 23).slice(0, tpl.openCount);
    const combined: ExamItem[] = [...mcqs, ...tfs, ...opens];

    setSelectedTemplate(tpl);
    setQuestions(combined);
    setAnswers({});
    setFlagged([]);
    setCurrentIdx(0);
    setPassThreshold(tpl.passThreshold);
    setSecondsLeft(tpl.suggestedMinutes * 60);
    setStartedAt(nowTs);
    setPhase('running');

    saveExamDraft({
      templateId: tpl.id,
      startedAt: new Date().toISOString(),
      questionIds: combined.map((q) => q.id),
      answers: {},
      flaggedIds: [],
      currentIndex: 0,
    });
  };

  const resumeDraft = () => {
    const draft = store.activeExamDraft;
    if (!draft) return;
    const allMap = new Map<string, ExamItem>([
      ...ALL_MCQ_QUESTIONS.map((q) => [q.id, q] as const),
      ...TRUE_FALSE_QUESTIONS.map((q) => [q.id, q] as const),
      ...ALL_OPEN_QUESTIONS.map((q) => [q.id, q] as const),
    ]);
    const restored = draft.questionIds
      .map((id) => allMap.get(id))
      .filter((x): x is ExamItem => Boolean(x));
    if (restored.length === 0) return;
    const tpl = EXAM_TEMPLATES.find((t) => t.id === draft.templateId) ?? EXAM_TEMPLATES[0];
    setSelectedTemplate(tpl);
    setQuestions(restored);
    setAnswers(draft.answers);
    setFlagged(draft.flaggedIds);
    setCurrentIdx(Math.min(draft.currentIndex, restored.length - 1));
    setPhase('running');
  };

  const setAnswer = (qId: string, val: number | boolean | string) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    saveExamDraft({
      templateId: selectedTemplate.id,
      startedAt: new Date(startedAt).toISOString(),
      questionIds: questions.map((q) => q.id),
      answers: next,
      flaggedIds: flagged,
      currentIndex: currentIdx,
    });
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => (prev.includes(qId) ? prev.filter((x) => x !== qId) : [...prev, qId]));
  };

  const results = useMemo(() => {
    if (phase !== 'results') return null;
    let correct = 0;
    let objectiveTotal = 0;
    const byModule: Record<string, { correct: number; total: number }> = {};
    const weakConceptIds: string[] = [];

    for (const q of questions) {
      if (!byModule[q.moduleId]) byModule[q.moduleId] = { correct: 0, total: 0 };
      const ans = answers[q.id];

      if (q.kind === 'mcq') {
        objectiveTotal += 1;
        byModule[q.moduleId].total += 1;
        if (ans === q.correctIndex) {
          correct += 1;
          byModule[q.moduleId].correct += 1;
        } else {
          weakConceptIds.push(q.conceptId);
        }
      } else if (q.kind === 'tf') {
        objectiveTotal += 1;
        byModule[q.moduleId].total += 1;
        if (ans === q.isTrue) {
          correct += 1;
          byModule[q.moduleId].correct += 1;
        } else {
          weakConceptIds.push(q.conceptId);
        }
      }
    }

    const pct = objectiveTotal > 0 ? Math.round((correct / objectiveTotal) * 100) : 100;
    return {
      correct,
      objectiveTotal,
      incorrect: objectiveTotal - correct,
      pct,
      byModule,
      weakConceptIds: Array.from(new Set(weakConceptIds)),
    };
  }, [phase, questions, answers]);

  const finishExam = () => {
    let correct = 0;
    let objectiveTotal = 0;
    const byModule: Record<string, { correct: number; total: number }> = {};
    const weakConceptIds: string[] = [];

    for (const q of questions) {
      if (!byModule[q.moduleId]) byModule[q.moduleId] = { correct: 0, total: 0 };
      const ans = answers[q.id];
      if (q.kind === 'mcq') {
        objectiveTotal += 1;
        byModule[q.moduleId].total += 1;
        const ok = ans === q.correctIndex;
        if (ok) {
          correct += 1;
          byModule[q.moduleId].correct += 1;
        } else {
          weakConceptIds.push(q.conceptId);
        }
        recordPracticeResult({
          questionId: q.id,
          conceptId: q.conceptId,
          moduleId: q.moduleId,
          isCorrect: ok,
          isApplicationOrIntegration:
            q.skillLevel === 'aplicacion' || q.skillLevel === 'integracion',
        });
      } else if (q.kind === 'tf') {
        objectiveTotal += 1;
        byModule[q.moduleId].total += 1;
        const ok = ans === q.isTrue;
        if (ok) {
          correct += 1;
          byModule[q.moduleId].correct += 1;
        } else {
          weakConceptIds.push(q.conceptId);
        }
        recordPracticeResult({
          questionId: q.id,
          conceptId: q.conceptId,
          moduleId: q.moduleId,
          isCorrect: ok,
        });
      }
    }

    const pct = objectiveTotal > 0 ? Math.round((correct / objectiveTotal) * 100) : 100;
    recordExamAttempt({
      id: `attempt-${Date.now()}`,
      templateId: selectedTemplate.id,
      title: selectedTemplate.title,
      completedAt: new Date().toISOString(),
      totalQuestions: Math.max(1, objectiveTotal),
      correctCount: correct,
      percentage: pct,
      byModule,
      weakConceptIds: Array.from(new Set(weakConceptIds)),
      durationSeconds: Math.round((Date.now() - startedAt) / 1000),
    });
    setPhase('results');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
          Estoy listo para rendir — Simulador de Parciales
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          10 Modelos Configurables de Simulacro
        </h1>
        <p className="text-xs text-[var(--fg-muted)] max-w-2xl">
          Aviso de rigor: estas preguntas son originales de práctica basadas en el apunte y NO
          reproducen un parcial oficial de la UAI. Duración, modalidad y porcentaje orientativo son
          configurables.
        </p>
      </div>

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="space-y-6">
          {store.activeExamDraft && (
            <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs">
                <p className="font-extrabold">Tenés un simulacro en curso guardado automáticamente</p>
                <p className="text-[var(--fg-secondary)]">
                  Podés retomarlo donde lo dejaste o iniciar uno nuevo.
                </p>
              </div>
              <button
                type="button"
                onClick={resumeDraft}
                className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold min-h-10"
              >
                Retomar simulacro
              </button>
            </div>
          )}

          {/* Mode & Config */}
          <div className="surface-card rounded-2xl p-5 grid sm:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1.5">
              <p className="font-bold">Modalidad de devolución</p>
              <div className="flex gap-2">
                {(['examen', 'practica'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setEvaluationMode(m)}
                    className={`flex-1 py-2 rounded-xl border font-bold min-h-10 ${
                      evaluationMode === m ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
                    }`}
                  >
                    {m === 'examen' ? 'Modo Examen' : 'Modo Práctica'}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[var(--fg-muted)]">
                {evaluationMode === 'examen'
                  ? 'Reserva las explicaciones para el resultado final.'
                  : 'Muestra la explicación inmediatamente después de responder.'}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-bold">Temporizador opcional</p>
              <label className="inline-flex items-center gap-2 font-semibold min-h-10 cursor-pointer">
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => setTimed(e.target.checked)}
                />
                Activar reloj orientativo
              </label>
            </div>

            <div className="space-y-1.5">
              <p className="font-bold">Porcentaje de referencia ({passThreshold}%)</p>
              <input
                type="range"
                min={50}
                max={85}
                step={5}
                value={passThreshold}
                onChange={(e) => setPassThreshold(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* 10 Templates Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {EXAM_TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                    <span className="uppercase">{tpl.mode}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />~{tpl.suggestedMinutes} min
                    </span>
                  </div>
                  <h2 className="font-extrabold text-base">{tpl.title}</h2>
                  <p className="text-xs text-[var(--fg-secondary)]">{tpl.description}</p>
                  <p className="text-[11px] text-[var(--fg-muted)]">
                    {tpl.mcqCount} opción múltiple · {tpl.tfCount} V/F · {tpl.openCount} abiertas/rúbrica
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam(tpl)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Comenzar simulacro
                </button>
              </div>
            ))}
          </div>

          {/* Custom Module Picker */}
          <div className="surface-card rounded-2xl p-5 space-y-3">
            <h2 className="font-extrabold text-sm">Armá tu parcial personalizado por módulos</h2>
            <div className="flex flex-wrap gap-2">
              {MODULES.map((m) => {
                const active = customModules.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() =>
                      setCustomModules((prev) =>
                        prev.includes(m.id) ? prev.filter((x) => x !== m.id) : [...prev, m.id]
                      )
                    }
                    className={`px-3 py-2 rounded-xl border text-xs font-bold min-h-10 ${
                      active ? 'bg-[#7C3AED] text-white border-[#7C3AED]' : 'surface-card'
                    }`}
                  >
                    M{m.number}: {m.author}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={customModules.length === 0}
              onClick={() => startExam(EXAM_TEMPLATES[8], customModules)}
              className="px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-xs font-bold disabled:opacity-40 min-h-11"
            >
              Iniciar parcial con los módulos seleccionados ({customModules.length})
            </button>
          </div>
        </div>
      )}

      {/* RUNNING PHASE */}
      {phase === 'running' && questions[currentIdx] && (() => {
        const q = questions[currentIdx];
        const currentAns = answers[q.id];
        const isFlagged = flagged.includes(q.id);
        return (
          <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div className="text-xs font-bold">
                <span>{selectedTemplate.title}</span>
                <span className="ml-2 text-[var(--fg-muted)]">
                  Pregunta {currentIdx + 1} de {questions.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {timed && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-xs font-mono font-bold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatTimer(secondsLeft)}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => toggleFlag(q.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold min-h-9 ${
                    isFlagged ? 'bg-amber-100 text-amber-900 border-amber-400' : 'surface-card'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  {isFlagged ? 'Marcada' : 'Marcar para revisar'}
                </button>
              </div>
            </div>

            {/* Question Navigator Pills */}
            <div className="flex flex-wrap gap-1.5">
              {questions.map((item, idx) => {
                const answered = answers[item.id] !== undefined && answers[item.id] !== '';
                const isFl = flagged.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Ir a pregunta ${idx + 1}`}
                    className={`w-8 h-8 rounded-lg text-xs font-bold border ${
                      idx === currentIdx
                        ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                        : isFl
                        ? 'bg-amber-100 text-amber-900 border-amber-400'
                        : answered
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Prompt */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase text-[#7C3AED] dark:text-[#A78BFA]">
                {q.author} · {q.reference} · {q.difficulty}
              </span>
              <p className="text-base sm:text-lg font-extrabold leading-snug">
                {q.kind === 'tf' ? q.statement : q.prompt}
              </p>
            </div>

            {/* Answer Controls */}
            {q.kind === 'mcq' && (
              <div className="space-y-2">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswer(q.id, idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium min-h-11 ${
                      currentAns === idx
                        ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                        : 'surface-card hover:border-[#7C3AED]'
                    }`}
                  >
                    <span className="font-extrabold mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                ))}
                {evaluationMode === 'practica' && currentAns !== undefined && (
                  <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs space-y-1">
                    <p className="font-bold">
                      {currentAns === q.correctIndex
                        ? '✓ Respuesta correcta'
                        : `✗ Correcta: ${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`}
                    </p>
                    <p>{q.explanation}</p>
                  </div>
                )}
              </div>
            )}

            {q.kind === 'tf' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: true, label: 'Verdadero' },
                    { val: false, label: 'Falso' },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => setAnswer(q.id, b.val)}
                      className={`p-3.5 rounded-xl border font-bold text-sm min-h-12 ${
                        currentAns === b.val
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                          : 'surface-card'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                {evaluationMode === 'practica' && currentAns !== undefined && (
                  <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs">
                    <strong>{currentAns === q.isTrue ? '✓ Correcto.' : '✗ Incorrecto.'}</strong>{' '}
                    {q.explanation}
                  </div>
                )}
              </div>
            )}

            {(q.kind === 'development' || q.kind === 'oral' || q.kind === 'author_relation') && (
              <div className="space-y-3">
                <p className="text-xs text-[var(--fg-muted)]">
                  {q.kind === 'oral'
                    ? 'Respondé en voz alta o escribí tu esquema clave. Al finalizar verás la respuesta modelo y la rúbrica de autoevaluación.'
                    : 'Redactá tu respuesta académica con vocabulario preciso. No se califica por coincidencia mecánica de palabras clave: al entregar la evaluarás con rúbrica transparente.'}
                </p>
                <textarea
                  rows={5}
                  value={typeof currentAns === 'string' ? currentAns : ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Escribí aquí tu desarrollo o punteo de respuesta..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-sm"
                />
              </div>
            )}

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold disabled:opacity-40 min-h-10"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold disabled:opacity-40 min-h-10"
                >
                  Siguiente →
                </button>
              </div>
              <button
                type="button"
                onClick={finishExam}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold min-h-11"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                Entregar simulacro y ver resultados
              </button>
            </div>
          </section>
        );
      })()}

      {/* RESULTS PHASE */}
      {phase === 'results' && results && (
        <div className="space-y-6">
          <section className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase text-[#7C3AED]">Resultado del simulacro</p>
                <h2 className="text-2xl font-extrabold">{selectedTemplate.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Nuevo simulacro
              </button>
            </div>

            {results.objectiveTotal > 0 && (
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-center">
                  <p className="text-xs text-[var(--fg-muted)]">Aciertos objetivos</p>
                  <p className="text-2xl font-extrabold text-emerald-600">{results.pct}%</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-center">
                  <p className="text-xs text-[var(--fg-muted)]">Correctas</p>
                  <p className="text-2xl font-extrabold">{results.correct}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-center">
                  <p className="text-xs text-[var(--fg-muted)]">A reforzar</p>
                  <p className="text-2xl font-extrabold text-amber-600">{results.incorrect}</p>
                </div>
              </div>
            )}

            <p className="text-sm font-semibold">
              {results.pct >= passThreshold
                ? `Superaste tu umbral orientativo (${passThreshold}%). Aprovechá las explicaciones abajo para pulir detalles.`
                : `Quedaste por debajo de tu umbral orientativo (${passThreshold}%). Este diagnóstico te muestra exactamente qué reforzar antes del parcial.`}
            </p>

            {/* Module breakdown */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {Object.entries(results.byModule)
                .filter(([, v]) => v.total > 0)
                .map(([mId, v]) => {
                  const mod = MODULES.find((m) => m.id === mId);
                  const p = Math.round((v.correct / v.total) * 100);
                  return (
                    <div key={mId} className="rounded-xl border border-[var(--border-subtle)] p-3 text-xs">
                      <p className="font-bold truncate">{mod?.author ?? mId}</p>
                      <p className="text-[var(--fg-muted)]">
                        {v.correct}/{v.total} ({p}%)
                      </p>
                    </div>
                  );
                })}
            </div>
          </section>

          {/* Detailed Review */}
          <section className="space-y-3">
            <h3 className="text-lg font-extrabold">Devolución detallada y rúbricas</h3>
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const ok =
                q.kind === 'mcq'
                  ? ans === q.correctIndex
                  : q.kind === 'tf'
                  ? ans === q.isTrue
                  : null;
              return (
                <div key={q.id} className="surface-card rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">
                      {idx + 1}. {q.author} ({q.reference})
                    </span>
                    {ok !== null && (
                      <span
                        className={`inline-flex items-center gap-1 font-bold text-xs ${
                          ok ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        {ok ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Correcta
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4" aria-hidden="true" /> A reforzar
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold">{q.kind === 'tf' ? q.statement : q.prompt}</p>
                  {q.kind === 'mcq' && (
                    <p className="text-xs text-[var(--fg-secondary)]">
                      <strong>Correcta:</strong> {q.options[q.correctIndex]} — {q.explanation}
                    </p>
                  )}
                  {q.kind === 'tf' && (
                    <p className="text-xs text-[var(--fg-secondary)]">
                      <strong>Correcta:</strong> {q.isTrue ? 'Verdadero' : 'Falso'} — {q.explanation}
                    </p>
                  )}
                  {(q.kind === 'development' || q.kind === 'oral' || q.kind === 'author_relation') && (
                    <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3 space-y-2 text-xs">
                      <p>
                        <strong>Respuesta orientativa:</strong> {q.modelAnswer}
                      </p>
                      <p>
                        <strong>Conceptos indispensables:</strong> {q.essentialConcepts.join(' · ')}
                      </p>
                      <p>
                        <strong>Rúbrica orientativa:</strong> {q.rubric.join(' / ')}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/estudiar"
              className="px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-11 inline-flex items-center"
            >
              Repasar módulos a reforzar →
            </Link>
            <Link
              href="/practicar/flashcards"
              className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-11 inline-flex items-center"
            >
              Practicar flashcards espaciadas
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
