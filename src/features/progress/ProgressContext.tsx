'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  ActiveExamDraft,
  ExamAttemptRecord,
  FlashcardRating,
  UserPreferences,
  UserProgressStore,
} from '@/types/learning';
import type { ModuleId } from '@/types/academic';
import {
  createDefaultProgress,
  loadProgressSync,
  parseImportedProgressJSON,
  recoverFromIndexedDB,
  saveProgressSync,
} from './storage';
import {
  updateConceptAfterPractice,
  updateFlashcardSchedule,
} from '@/features/spaced-repetition/engine';

interface ProgressContextValue {
  store: UserProgressStore;
  hydrated: boolean;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  recordConceptVisit: (conceptId: string, moduleId: ModuleId, level: number) => void;
  recordPracticeResult: (params: {
    questionId: string;
    conceptId: string;
    moduleId: ModuleId;
    isCorrect: boolean;
    isApplicationOrIntegration?: boolean;
    confidence?: 1 | 2 | 3 | 4;
  }) => void;
  recordFlashcardReview: (cardId: string, rating: FlashcardRating) => void;
  markStoryCompleted: (storyId: string) => void;
  markLabCompleted: (labId: string) => void;
  recordGameScore: (gameId: string, score: number) => void;
  toggleFavoriteConcept: (conceptId: string) => void;
  toggleFavoriteSummary: (summaryId: string) => void;
  saveExamDraft: (draft: ActiveExamDraft | null) => void;
  recordExamAttempt: (attempt: ExamAttemptRecord) => void;
  importBackup: (jsonText: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function computeAchievements(next: UserProgressStore): string[] {
  const badges = new Set(next.achievements);
  const studiedCount = Object.keys(next.conceptProgress).length;
  if (studiedCount >= 1) badges.add('primer_paso');
  if (studiedCount >= 10) badges.add('explorador_10');
  if (next.completedStories.length >= 1) badges.add('primera_historia');
  if (next.completedStories.length >= 6) badges.add('lector_completo');
  if (next.completedLabs.length >= 3) badges.add('cientifico_en_practica');
  if (next.examHistory.length >= 1) badges.add('primer_simulacro');
  if (next.examHistory.some((e) => e.percentage >= 80)) badges.add('simulacro_destacado');
  if (Object.keys(next.flashcardReviews).length >= 15) badges.add('memoria_activa');
  return Array.from(badges);
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<UserProgressStore>(() => createDefaultProgress());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const sync = loadProgressSync();
      setStore(sync);
      setHydrated(true);

      if (sync.xp === 0 && Object.keys(sync.conceptProgress).length === 0) {
        void recoverFromIndexedDB().then((idb) => {
          if (active && idb && (idb.xp > 0 || Object.keys(idb.conceptProgress).length > 0)) {
            setStore(idb);
            saveProgressSync(idb);
          }
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const html = document.documentElement;
    html.setAttribute('data-theme', store.preferences.theme);
    html.setAttribute('data-font-scale', store.preferences.fontScale);
    html.setAttribute(
      'data-reduced-motion',
      store.preferences.reducedMotion ? 'true' : 'false'
    );
  }, [store.preferences, hydrated]);

  const commit = useCallback((updater: (prev: UserProgressStore) => UserProgressStore) => {
    setStore((prev) => {
      const updated = updater(prev);
      const withMeta: UserProgressStore = {
        ...updated,
        updatedAt: new Date().toISOString(),
        achievements: computeAchievements(updated),
      };
      saveProgressSync(withMeta);
      return withMeta;
    });
  }, []);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      commit((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      }));
    },
    [commit]
  );

  const recordConceptVisit = useCallback(
    (conceptId: string, moduleId: ModuleId, level: number) => {
      commit((prev) => {
        const current = prev.conceptProgress[conceptId];
        const visited = current
          ? Array.from(new Set([...current.levelsVisited, level]))
          : [level];
        const nextConcept = current
          ? {
              ...current,
              levelsVisited: visited,
              mastery:
                current.mastery === 'sin_estudiar' ? 'en_exploracion' : current.mastery,
            }
          : {
              conceptId,
              moduleId,
              attempts: 0,
              correct: 0,
              incorrect: 0,
              applicationCorrect: 0,
              distinctSessionDays: [],
              lastReviewedAt: new Date().toISOString(),
              nextReviewAt: null,
              intervalDays: 0,
              declaredConfidence: 2 as const,
              mastery: 'en_exploracion' as const,
              levelsVisited: visited,
            };
        const gainedXp = !current || !current.levelsVisited.includes(level) ? 5 : 0;
        return {
          ...prev,
          xp: prev.xp + gainedXp,
          conceptProgress: {
            ...prev.conceptProgress,
            [conceptId]: nextConcept,
          },
        };
      });
    },
    [commit]
  );

  const recordPracticeResult = useCallback(
    ({
      questionId,
      conceptId,
      moduleId,
      isCorrect,
      isApplicationOrIntegration = false,
      confidence,
    }: {
      questionId: string;
      conceptId: string;
      moduleId: ModuleId;
      isCorrect: boolean;
      isApplicationOrIntegration?: boolean;
      confidence?: 1 | 2 | 3 | 4;
    }) => {
      commit((prev) => {
        const nextConcept = updateConceptAfterPractice(
          prev.conceptProgress[conceptId],
          conceptId,
          moduleId,
          isCorrect,
          isApplicationOrIntegration,
          prev.preferences.examDateISO,
          confidence
        );

        const nextMistakes = { ...prev.mistakes };
        if (!isCorrect) {
          const m = nextMistakes[questionId];
          nextMistakes[questionId] = {
            questionId,
            conceptId,
            moduleId,
            wrongCount: (m?.wrongCount ?? 0) + 1,
            lastMissedAt: new Date().toISOString(),
            resolved: false,
          };
        } else if (nextMistakes[questionId]) {
          nextMistakes[questionId] = {
            ...nextMistakes[questionId],
            resolved: true,
          };
        }

        return {
          ...prev,
          xp: prev.xp + (isCorrect ? 15 : 5),
          conceptProgress: {
            ...prev.conceptProgress,
            [conceptId]: nextConcept,
          },
          mistakes: nextMistakes,
        };
      });
    },
    [commit]
  );

  const recordFlashcardReview = useCallback(
    (cardId: string, rating: FlashcardRating) => {
      commit((prev) => ({
        ...prev,
        xp: prev.xp + (rating === 'no_recorde' ? 5 : 10),
        flashcardReviews: {
          ...prev.flashcardReviews,
          [cardId]: updateFlashcardSchedule(
            prev.flashcardReviews[cardId],
            cardId,
            rating,
            prev.preferences.examDateISO
          ),
        },
      }));
    },
    [commit]
  );

  const markStoryCompleted = useCallback(
    (storyId: string) => {
      commit((prev) => {
        if (prev.completedStories.includes(storyId)) return prev;
        return {
          ...prev,
          xp: prev.xp + 40,
          completedStories: [...prev.completedStories, storyId],
        };
      });
    },
    [commit]
  );

  const markLabCompleted = useCallback(
    (labId: string) => {
      commit((prev) => {
        if (prev.completedLabs.includes(labId)) return prev;
        return {
          ...prev,
          xp: prev.xp + 35,
          completedLabs: [...prev.completedLabs, labId],
        };
      });
    },
    [commit]
  );

  const recordGameScore = useCallback(
    (gameId: string, score: number) => {
      commit((prev) => ({
        ...prev,
        xp: prev.xp + Math.max(10, Math.min(50, score * 5)),
        completedGames: {
          ...prev.completedGames,
          [gameId]: Math.max(prev.completedGames[gameId] ?? 0, score),
        },
      }));
    },
    [commit]
  );

  const toggleFavoriteConcept = useCallback(
    (conceptId: string) => {
      commit((prev) => {
        const exists = prev.favoriteConceptIds.includes(conceptId);
        return {
          ...prev,
          favoriteConceptIds: exists
            ? prev.favoriteConceptIds.filter((id) => id !== conceptId)
            : [...prev.favoriteConceptIds, conceptId],
        };
      });
    },
    [commit]
  );

  const toggleFavoriteSummary = useCallback(
    (summaryId: string) => {
      commit((prev) => {
        const exists = prev.favoriteSummaryIds.includes(summaryId);
        return {
          ...prev,
          favoriteSummaryIds: exists
            ? prev.favoriteSummaryIds.filter((id) => id !== summaryId)
            : [...prev.favoriteSummaryIds, summaryId],
        };
      });
    },
    [commit]
  );

  const saveExamDraft = useCallback(
    (draft: ActiveExamDraft | null) => {
      commit((prev) => ({
        ...prev,
        activeExamDraft: draft,
      }));
    },
    [commit]
  );

  const recordExamAttempt = useCallback(
    (attempt: ExamAttemptRecord) => {
      commit((prev) => ({
        ...prev,
        xp: prev.xp + 60,
        activeExamDraft: null,
        examHistory: [attempt, ...prev.examHistory].slice(0, 30),
      }));
    },
    [commit]
  );

  const importBackup = useCallback(
    (jsonText: string) => {
      const result = parseImportedProgressJSON(jsonText);
      if (!result.ok) return { ok: false, error: result.error };
      setStore(result.data);
      saveProgressSync(result.data);
      return { ok: true };
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setStore(fresh);
    saveProgressSync(fresh);
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        store,
        hydrated,
        updatePreferences,
        recordConceptVisit,
        recordPracticeResult,
        recordFlashcardReview,
        markStoryCompleted,
        markLabCompleted,
        recordGameScore,
        toggleFavoriteConcept,
        toggleFavoriteSummary,
        saveExamDraft,
        recordExamAttempt,
        importBackup,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress debe utilizarse dentro de ProgressProvider');
  }
  return ctx;
}
