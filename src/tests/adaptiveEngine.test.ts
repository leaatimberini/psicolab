import { describe, it, expect } from 'vitest';
import {
  computeNextIntervalDays,
  updateConceptAfterPractice,
  updateFlashcardSchedule,
  buildAdaptiveRecommendations,
} from '@/features/spaced-repetition/engine';
import { createDefaultProgress } from '@/features/progress/storage';
import { ALL_CONCEPTS } from '@/content/concepts';

describe('Motor de Aprendizaje Adaptativo y Repetición Espaciada', () => {
  it('no marca un concepto como comprendido o consolidado por un único acierto', () => {
    const afterOne = updateConceptAfterPractice(
      undefined,
      'm1-complejidad-polos',
      'm1-morin',
      true,
      true,
      null
    );
    expect(afterOne.mastery).toBe('en_aprendizaje');
    expect(afterOne.mastery).not.toBe('comprendido');
    expect(afterOne.mastery).not.toBe('consolidado');
  });

  it('marca necesita_refuerzo cuando predominan los errores', () => {
    let state = updateConceptAfterPractice(
      undefined,
      'm5-doble-formacion',
      'm5-colombo',
      false,
      false,
      null
    );
    state = updateConceptAfterPractice(
      state,
      'm5-doble-formacion',
      'm5-colombo',
      false,
      false,
      null
    );
    expect(state.mastery).toBe('necesita_refuerzo');
  });

  it('comprime intervalos de repetición espaciada cuando el parcial está próximo', () => {
    const inTwoDays = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
    const normalNext = computeNextIntervalDays(3, true, null);
    const urgentNext = computeNextIntervalDays(3, true, inTwoDays);
    expect(normalNext).toBe(7);
    expect(urgentNext).toBeLessThanOrEqual(1);
  });

  it('actualiza correctamente los intervalos de flashcards según autoevaluación', () => {
    const forgot = updateFlashcardSchedule(undefined, 'fc-001', 'no_recorde', null);
    const mastered = updateFlashcardSchedule(undefined, 'fc-002', 'puedo_explicarlo', null);
    expect(forgot.intervalDays).toBeLessThan(mastered.intervalDays);
  });

  it('prioriza en recomendaciones los conceptos con estado necesita_refuerzo', () => {
    const store = createDefaultProgress();
    store.conceptProgress['m7-zdp-funciones'] = {
      conceptId: 'm7-zdp-funciones',
      moduleId: 'm7-wertsch',
      attempts: 3,
      correct: 0,
      incorrect: 3,
      applicationCorrect: 0,
      distinctSessionDays: ['2026-12-13'],
      lastReviewedAt: new Date().toISOString(),
      nextReviewAt: new Date().toISOString(),
      intervalDays: 0.25,
      declaredConfidence: 1,
      mastery: 'necesita_refuerzo',
      levelsVisited: [1],
    };
    const recs = buildAdaptiveRecommendations(store, ALL_CONCEPTS);
    expect(recs.length).toBeGreaterThan(0);
    expect(recs[0].conceptId).toBe('m7-zdp-funciones');
    expect(recs[0].priority).toBe('alta');
  });
});
