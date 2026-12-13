'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookMarked, CheckCircle2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { STORIES } from '@/content/stories/storiesData';
import { StoryIllustration } from '@/components/stories/StoryIllustration';
import { useProgress } from '@/features/progress/ProgressContext';

export default function HistoriasPage() {
  const { store, markStoryCompleted } = useProgress();
  const [selectedId, setSelectedId] = useState(STORIES[0].id);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showExamAnswer, setShowExamAnswer] = useState(false);

  const story = STORIES.find((s) => s.id === selectedId) ?? STORIES[0];
  const scene = story.scenes[sceneIdx] ?? story.scenes[0];
  const isLastScene = sceneIdx === story.scenes.length - 1;

  const selectStory = (id: string) => {
    setSelectedId(id);
    setSceneIdx(0);
    setChosenOption(null);
    setShowTranscript(false);
    setShowExamAnswer(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
          PsicoHistorias — La Psicología en acción
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Historietas interactivas para comprender teorías
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Recorré 6 capítulos ilustrados con Sofía, Mateo, Valentina y la profesora. Son
          ficciones educativas diseñadas para bajar la complejidad teórica a situaciones
          concretas.
        </p>
      </div>

      {/* Chapter Selector */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {STORIES.map((s) => {
          const done = store.completedStories.includes(s.id);
          const active = s.id === story.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => selectStory(s.id)}
              className={`p-4 rounded-2xl border text-left transition-colors space-y-1.5 ${
                active
                  ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED] dark:border-[#7C3AED]'
                  : 'surface-card hover:border-[#7C3AED]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1">
                  <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
                  Historia {s.number}
                </span>
                {done && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-label="Completada" />
                )}
              </div>
              <p className="font-extrabold text-sm">{s.title}</p>
              <p className={`text-xs ${active ? 'text-slate-200' : 'text-[var(--fg-muted)]'}`}>
                {s.author}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Story Stage */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold">
              Historia {story.number}: {story.title}
            </h2>
            <p className="text-xs text-[var(--fg-muted)]">{story.fictionDisclaimer}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowTranscript((t) => !t)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            {showTranscript ? 'Ocultar transcripción' : 'Transcripción accesible'}
          </button>
        </div>

        {showTranscript ? (
          <div className="rounded-2xl bg-[var(--bg-surface-muted)] p-4 space-y-4 text-sm">
            <h3 className="font-bold">Transcripción completa — {story.title}</h3>
            {story.scenes.map((sc, i) => (
              <div key={sc.id} className="space-y-1 border-b border-[var(--border-subtle)] pb-3">
                <p className="font-bold">
                  Escena {i + 1}: {sc.title} ({sc.setting})
                </p>
                <p className="text-[var(--fg-secondary)]">{sc.narration}</p>
                {sc.dialogue.map((d, j) => (
                  <p key={j}>
                    <strong>{d.speaker}:</strong> «{d.text}»
                  </p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${story.id}-${scene.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[var(--fg-muted)]">
                <span>
                  Escena {sceneIdx + 1} de {story.scenes.length}: {scene.title}
                </span>
                <div className="flex gap-1">
                  {story.scenes.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      aria-label={`Ir a escena ${idx + 1}`}
                      onClick={() => {
                        setSceneIdx(idx);
                        setChosenOption(null);
                      }}
                      className={`w-6 h-2 rounded-full transition-colors ${
                        idx === sceneIdx ? 'bg-[#7C3AED]' : 'bg-[var(--border-subtle)]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <StoryIllustration scene={scene} />

              <div className="space-y-3">
                <p className="text-sm sm:text-base leading-relaxed">{scene.narration}</p>
                <div className="space-y-2">
                  {scene.dialogue.map((line, i) => (
                    <motion.div
                      key={`${scene.id}-dlg-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: 0.06 + i * 0.07 }}
                      className="rounded-xl bg-[var(--bg-surface-muted)] px-4 py-3 text-sm"
                    >
                      <span className="font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                        {line.speaker}:{' '}
                      </span>
                      <span>«{line.text}»</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Interactive Decision if present */}
              {scene.choicePrompt && scene.choices && (
                <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/5 p-4 space-y-3">
                  <p className="text-sm font-extrabold">{scene.choicePrompt}</p>
                  <div className="space-y-2">
                    {scene.choices.map((ch, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setChosenOption(idx)}
                        className={`w-full text-left p-3 rounded-xl border text-sm font-medium transition-colors min-h-11 ${
                          chosenOption === idx
                            ? ch.isOptimal
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100'
                              : 'bg-amber-100 border-amber-500 text-amber-950 dark:bg-amber-950 dark:text-amber-100'
                            : 'surface-card hover:border-[#7C3AED]'
                        }`}
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence>
                    {chosenOption !== null && (
                      <motion.p
                        key={`fb-${chosenOption}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="text-xs font-semibold pt-1"
                      >
                        {scene.choices[chosenOption].feedback}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={sceneIdx === 0}
                  onClick={() => {
                    setSceneIdx((i) => Math.max(0, i - 1));
                    setChosenOption(null);
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold disabled:opacity-40 min-h-11"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Escena anterior
                </button>

                {!isLastScene ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSceneIdx((i) => Math.min(story.scenes.length - 1, i + 1));
                      setChosenOption(null);
                    }}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-11"
                  >
                    Siguiente escena
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => markStoryCompleted(story.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold min-h-11"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {store.completedStories.includes(story.id)
                      ? 'Historia completada'
                      : 'Marcar historia como completada (+40 XP)'}
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Theoretical Wrap-up & Exam Question */}
        {isLastScene && (
          <div className="rounded-2xl bg-[var(--bg-surface-muted)] p-4 sm:p-5 space-y-3 border-t border-[var(--border-subtle)]">
            <h3 className="font-extrabold text-sm">Explicación teórica final ({story.author})</h3>
            <p className="text-sm leading-relaxed">{story.theoreticalExplanation}</p>
            <div className="flex flex-wrap gap-1.5">
              {story.relatedConcepts.map((c) => (
                <span
                  key={c}
                  className="text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="surface-card rounded-xl p-4 space-y-2">
              <p className="text-xs font-bold uppercase text-[#7C3AED]">Pregunta de parcial asociada</p>
              <p className="text-sm font-bold">{story.examQuestion.prompt}</p>
              <button
                type="button"
                onClick={() => setShowExamAnswer((v) => !v)}
                className="text-xs font-bold text-[#7C3AED] underline"
              >
                {showExamAnswer ? 'Ocultar respuesta orientativa' : 'Ver respuesta orientativa'}
              </button>
              {showExamAnswer && (
                <p className="text-sm text-[var(--fg-secondary)] pt-1">
                  {story.examQuestion.modelAnswer}
                </p>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
