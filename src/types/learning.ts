import { z } from 'zod';
import type { ModuleId } from './academic';

export type MasteryState =
  | 'sin_estudiar'
  | 'en_exploracion'
  | 'en_aprendizaje'
  | 'necesita_refuerzo'
  | 'comprendido'
  | 'consolidado';

export type ThemeMode = 'light' | 'dark' | 'reading';
export type FontScale = 'sm' | 'md' | 'lg' | 'xl';
export type FlashcardRating = 'no_recorde' | 'me_costo' | 'lo_recorde' | 'puedo_explicarlo';

export interface ConceptProgress {
  conceptId: string;
  moduleId: ModuleId;
  attempts: number;
  correct: number;
  incorrect: number;
  applicationCorrect: number;
  distinctSessionDays: string[]; // YYYY-MM-DD
  lastReviewedAt: string | null;
  nextReviewAt: string | null;
  intervalDays: number;
  declaredConfidence: 1 | 2 | 3 | 4;
  mastery: MasteryState;
  levelsVisited: number[];
}

export interface FlashcardReviewState {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  lastReviewedAt: string;
  nextReviewAt: string;
  lastRating: FlashcardRating;
}

export interface ExamAttemptRecord {
  id: string;
  templateId: string;
  title: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  byModule: Record<string, { correct: number; total: number }>;
  weakConceptIds: string[];
  durationSeconds: number;
}

export interface MistakeRecord {
  questionId: string;
  conceptId: string;
  moduleId: ModuleId;
  wrongCount: number;
  lastMissedAt: string;
  resolved: boolean;
}

export interface UserPreferences {
  theme: ThemeMode;
  focusMode: boolean;
  reducedMotion: boolean;
  fontScale: FontScale;
  examDateISO: string | null;
  dailyMinutesGoal: number;
  studentName: string;
}

export interface ActiveExamDraft {
  templateId: string;
  startedAt: string;
  questionIds: string[];
  answers: Record<string, number | boolean | string>;
  flaggedIds: string[];
  currentIndex: number;
}

export interface UserProgressStore {
  schemaVersion: number;
  updatedAt: string;
  xp: number;
  completedStories: string[];
  completedLabs: string[];
  completedGames: Record<string, number>;
  favoriteConceptIds: string[];
  favoriteSummaryIds: string[];
  achievements: string[];
  conceptProgress: Record<string, ConceptProgress>;
  flashcardReviews: Record<string, FlashcardReviewState>;
  examHistory: ExamAttemptRecord[];
  mistakes: Record<string, MistakeRecord>;
  activeExamDraft: ActiveExamDraft | null;
  preferences: UserPreferences;
}

export const CURRENT_SCHEMA_VERSION = 1;

export const userPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'reading']),
  focusMode: z.boolean(),
  reducedMotion: z.boolean(),
  fontScale: z.enum(['sm', 'md', 'lg', 'xl']),
  examDateISO: z.string().nullable(),
  dailyMinutesGoal: z.number().min(10).max(360),
  studentName: z.string().max(60),
});

export const conceptProgressSchema = z.object({
  conceptId: z.string(),
  moduleId: z.enum([
    'm1-morin',
    'm2-chamorro',
    'm3-pozo-aprendices',
    'm4-pozo-cognitivas',
    'm5-colombo',
    'm6-klimovsky-kuhn',
    'm7-wertsch',
    'm8-relaciones',
  ]),
  attempts: z.number().int().min(0),
  correct: z.number().int().min(0),
  incorrect: z.number().int().min(0),
  applicationCorrect: z.number().int().min(0),
  distinctSessionDays: z.array(z.string()),
  lastReviewedAt: z.string().nullable(),
  nextReviewAt: z.string().nullable(),
  intervalDays: z.number().min(0),
  declaredConfidence: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  mastery: z.enum([
    'sin_estudiar',
    'en_exploracion',
    'en_aprendizaje',
    'necesita_refuerzo',
    'comprendido',
    'consolidado',
  ]),
  levelsVisited: z.array(z.number().int()),
});

export const userProgressSchema = z.object({
  schemaVersion: z.number().int().min(1),
  updatedAt: z.string(),
  xp: z.number().int().min(0),
  completedStories: z.array(z.string()),
  completedLabs: z.array(z.string()),
  completedGames: z.record(z.string(), z.number()),
  favoriteConceptIds: z.array(z.string()),
  favoriteSummaryIds: z.array(z.string()),
  achievements: z.array(z.string()),
  conceptProgress: z.record(z.string(), conceptProgressSchema),
  flashcardReviews: z.record(
    z.string(),
    z.object({
      cardId: z.string(),
      intervalDays: z.number().min(0),
      easeFactor: z.number().min(1.1),
      repetitions: z.number().int().min(0),
      lastReviewedAt: z.string(),
      nextReviewAt: z.string(),
      lastRating: z.enum(['no_recorde', 'me_costo', 'lo_recorde', 'puedo_explicarlo']),
    })
  ),
  examHistory: z.array(
    z.object({
      id: z.string(),
      templateId: z.string(),
      title: z.string(),
      completedAt: z.string(),
      totalQuestions: z.number().int().min(1),
      correctCount: z.number().int().min(0),
      percentage: z.number().min(0).max(100),
      byModule: z.record(
        z.string(),
        z.object({ correct: z.number().int().min(0), total: z.number().int().min(0) })
      ),
      weakConceptIds: z.array(z.string()),
      durationSeconds: z.number().min(0),
    })
  ),
  mistakes: z.record(
    z.string(),
    z.object({
      questionId: z.string(),
      conceptId: z.string(),
      moduleId: z.enum([
        'm1-morin',
        'm2-chamorro',
        'm3-pozo-aprendices',
        'm4-pozo-cognitivas',
        'm5-colombo',
        'm6-klimovsky-kuhn',
        'm7-wertsch',
        'm8-relaciones',
      ]),
      wrongCount: z.number().int().min(1),
      lastMissedAt: z.string(),
      resolved: z.boolean(),
    })
  ),
  activeExamDraft: z
    .object({
      templateId: z.string(),
      startedAt: z.string(),
      questionIds: z.array(z.string()),
      answers: z.record(z.string(), z.union([z.number(), z.boolean(), z.string()])),
      flaggedIds: z.array(z.string()),
      currentIndex: z.number().int().min(0),
    })
    .nullable(),
  preferences: userPreferencesSchema,
});
