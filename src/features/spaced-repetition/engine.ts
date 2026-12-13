import type {
  ConceptProgress,
  FlashcardRating,
  FlashcardReviewState,
  MasteryState,
  UserProgressStore,
} from '@/types/learning';
import type { Concept, ModuleId } from '@/types/academic';
import { daysUntil, todayDateKey } from '@/lib/utils';

const BASE_INTERVALS_DAYS = [0.25, 1, 3, 7, 14]; // ~6h (same session/day), 1d, 3d, 7d, 14d

export function computeNextIntervalDays(
  currentIntervalDays: number,
  isCorrect: boolean,
  examDateISO: string | null
): number {
  let next: number;
  if (!isCorrect) {
    next = BASE_INTERVALS_DAYS[0];
  } else {
    const idx = BASE_INTERVALS_DAYS.findIndex((d) => d > currentIntervalDays);
    next = idx === -1 ? 14 : BASE_INTERVALS_DAYS[idx];
  }

  const remaining = daysUntil(examDateISO);
  if (remaining !== null && remaining > 0) {
    if (remaining <= 2) {
      next = Math.min(next, 0.5);
    } else if (remaining <= 7) {
      next = Math.min(next, Math.max(1, Math.floor(remaining / 2)));
    } else if (remaining <= 14) {
      next = Math.min(next, 7);
    }
  }
  return next;
}

export function addDaysISO(days: number, from = new Date()): string {
  const ms = Math.round(days * 24 * 60 * 60 * 1000);
  return new Date(from.getTime() + ms).toISOString();
}

/**
 * Evaluates mastery state transparently:
 * - Never marks a concept as 'comprendido' or 'consolidado' from a single right answer.
 * - Combines active recall accuracy, distinct session days, and application exercises.
 */
export function evaluateMasteryState(p: ConceptProgress): MasteryState {
  if (p.attempts === 0 && p.levelsVisited.length === 0) return 'sin_estudiar';
  if (p.attempts === 0 && p.levelsVisited.length > 0) return 'en_exploracion';

  const accuracy = p.attempts > 0 ? p.correct / p.attempts : 0;

  if (p.incorrect >= 2 && accuracy < 0.6) {
    return 'necesita_refuerzo';
  }
  if (p.attempts >= 1 && accuracy < 0.5) {
    return 'necesita_refuerzo';
  }
  if (
    p.correct >= 4 &&
    accuracy >= 0.85 &&
    p.applicationCorrect >= 1 &&
    p.distinctSessionDays.length >= 2
  ) {
    return 'consolidado';
  }
  if (p.correct >= 2 && accuracy >= 0.75 && (p.applicationCorrect >= 1 || p.attempts >= 3)) {
    return 'comprendido';
  }
  return 'en_aprendizaje';
}

export function updateConceptAfterPractice(
  existing: ConceptProgress | undefined,
  conceptId: string,
  moduleId: ModuleId,
  isCorrect: boolean,
  isApplicationOrIntegration: boolean,
  examDateISO: string | null,
  confidence?: 1 | 2 | 3 | 4
): ConceptProgress {
  const now = new Date();
  const today = todayDateKey();

  const base: ConceptProgress = existing ?? {
    conceptId,
    moduleId,
    attempts: 0,
    correct: 0,
    incorrect: 0,
    applicationCorrect: 0,
    distinctSessionDays: [],
    lastReviewedAt: null,
    nextReviewAt: null,
    intervalDays: 0,
    declaredConfidence: 2,
    mastery: 'sin_estudiar',
    levelsVisited: [],
  };

  const days = base.distinctSessionDays.includes(today)
    ? base.distinctSessionDays
    : [...base.distinctSessionDays, today];

  const intervalDays = computeNextIntervalDays(base.intervalDays, isCorrect, examDateISO);

  const updated: ConceptProgress = {
    ...base,
    attempts: base.attempts + 1,
    correct: base.correct + (isCorrect ? 1 : 0),
    incorrect: base.incorrect + (isCorrect ? 0 : 1),
    applicationCorrect:
      base.applicationCorrect + (isCorrect && isApplicationOrIntegration ? 1 : 0),
    distinctSessionDays: days,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: addDaysISO(intervalDays, now),
    intervalDays,
    declaredConfidence: confidence ?? base.declaredConfidence,
    mastery: base.mastery,
  };

  updated.mastery = evaluateMasteryState(updated);
  return updated;
}

export function updateFlashcardSchedule(
  existing: FlashcardReviewState | undefined,
  cardId: string,
  rating: FlashcardRating,
  examDateISO: string | null
): FlashcardReviewState {
  const now = new Date();
  let ease = existing?.easeFactor ?? 2.3;
  let reps = existing?.repetitions ?? 0;
  let interval = existing?.intervalDays ?? 0;

  if (rating === 'no_recorde') {
    reps = 0;
    interval = 0.25;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 'me_costo') {
    reps = Math.max(1, reps);
    interval = 1;
    ease = Math.max(1.3, ease - 0.1);
  } else if (rating === 'lo_recorde') {
    reps += 1;
    interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.min(14, Math.round(interval * ease));
  } else {
    // puedo_explicarlo
    reps += 1;
    ease = Math.min(2.8, ease + 0.12);
    interval = reps === 1 ? 3 : reps === 2 ? 7 : 14;
  }

  const remaining = daysUntil(examDateISO);
  if (remaining !== null && remaining > 0 && remaining <= 7) {
    interval = Math.min(interval, Math.max(0.5, Math.floor(remaining / 2)));
  }

  return {
    cardId,
    intervalDays: interval,
    easeFactor: Number(ease.toFixed(2)),
    repetitions: reps,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: addDaysISO(interval, now),
    lastRating: rating,
  };
}

export interface AdaptiveRecommendation {
  title: string;
  reason: string;
  href: string;
  priority: 'alta' | 'media' | 'normal';
  moduleId?: ModuleId;
  conceptId?: string;
}

export function buildAdaptiveRecommendations(
  store: UserProgressStore,
  concepts: Concept[]
): AdaptiveRecommendation[] {
  const recs: AdaptiveRecommendation[] = [];
  const now = Date.now();

  // 1. Concepts needing reinforcement
  const weak = Object.values(store.conceptProgress)
    .filter((p) => p.mastery === 'necesita_refuerzo')
    .sort((a, b) => b.incorrect - a.incorrect);

  for (const item of weak.slice(0, 2)) {
    const concept = concepts.find((c) => c.id === item.conceptId);
    if (concept) {
      recs.push({
        title: `Reforzar: ${concept.title}`,
        reason: `Registraste ${item.incorrect} error(es) recientes en ${concept.author}. Conviene repasar la explicación y hacer un ejemplo nuevo.`,
        href: `/estudiar/${concept.moduleId}?concepto=${concept.id}`,
        priority: 'alta',
        moduleId: concept.moduleId,
        conceptId: concept.id,
      });
    }
  }

  // 2. Due spaced repetition reviews
  const dueConcepts = Object.values(store.conceptProgress).filter(
    (p) => p.nextReviewAt && new Date(p.nextReviewAt).getTime() <= now
  );
  if (dueConcepts.length > 0) {
    const first = concepts.find((c) => c.id === dueConcepts[0].conceptId);
    recs.push({
      title: `Tenés ${dueConcepts.length} repaso(s) espaciado(s) vencido(s)`,
      reason: first
        ? `Recuperar "${first.title}" hoy fortalece la memoria a largo plazo antes del olvido.`
        : 'Una sesión corta de recuperación activa consolida lo estudiado.',
      href: '/practicar/flashcards?filtro=pendientes',
      priority: 'alta',
    });
  }

  // 3. Exam proximity recommendation
  const remaining = daysUntil(store.preferences.examDateISO);
  if (remaining !== null && remaining <= 3 && remaining >= 0) {
    recs.push({
      title: remaining === 0 ? 'Modo Rindo Hoy activado' : `Faltan ${remaining} día(s) para el parcial`,
      reason: 'Priorizá conceptos centrales, relaciones entre autores y un simulacro breve.',
      href: '/guias',
      priority: 'alta',
    });
  }

  // 4. Next unstudied concept
  const unstudied = concepts.find((c) => !store.conceptProgress[c.id]);
  if (unstudied) {
    recs.push({
      title: `Siguiente paso: ${unstudied.title}`,
      reason: `Módulo de ${unstudied.author}. Todavía no exploraste este concepto clave del apunte.`,
      href: `/estudiar/${unstudied.moduleId}?concepto=${unstudied.id}`,
      priority: 'media',
      moduleId: unstudied.moduleId,
      conceptId: unstudied.id,
    });
  }

  // 5. Integrative relations if several modules started
  const startedModules = new Set(Object.values(store.conceptProgress).map((p) => p.moduleId));
  if (startedModules.size >= 2 && !startedModules.has('m8-relaciones')) {
    recs.push({
      title: 'Conectá los autores en el Módulo 8',
      reason: 'Ya empezaste varios bloques: unirlos en los 4 ejes integradores mejora el rendimiento en preguntas de desarrollo.',
      href: '/estudiar/m8-relaciones',
      priority: 'normal',
      moduleId: 'm8-relaciones',
    });
  }

  return recs.slice(0, 4);
}
