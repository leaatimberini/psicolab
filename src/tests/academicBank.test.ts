import { describe, it, expect } from 'vitest';
import { MODULES } from '@/content/modules/modulesData';
import { ALL_CONCEPTS } from '@/content/concepts';
import { STORIES } from '@/content/stories/storiesData';
import { CASE_STUDIES } from '@/content/cases/casesData';
import { FLASHCARDS } from '@/content/flashcards/flashcardsData';
import {
  ALL_MCQ_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  DEVELOPMENT_QUESTIONS,
  AUTHOR_RELATION_QUESTIONS,
  ORAL_QUESTIONS,
  ERROR_DETECTION_ITEMS,
  EXAM_TEMPLATES,
} from '@/content/questions';

describe('Auditoría Académica del Banco y Contenidos', () => {
  it('cubre los 8 módulos obligatorios (7 bibliográficos + integrador)', () => {
    expect(MODULES).toHaveLength(8);
    for (const mod of MODULES) {
      const concepts = ALL_CONCEPTS.filter((c) => c.moduleId === mod.id);
      expect(concepts.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('cumple los objetivos mínimos de cantidad del banco de preguntas', () => {
    expect(ALL_MCQ_QUESTIONS.length).toBeGreaterThanOrEqual(280);
    expect(TRUE_FALSE_QUESTIONS.length).toBeGreaterThanOrEqual(100);
    expect(FLASHCARDS.length).toBeGreaterThanOrEqual(150);
    expect(DEVELOPMENT_QUESTIONS.length).toBeGreaterThanOrEqual(50);
    expect(AUTHOR_RELATION_QUESTIONS.length).toBeGreaterThanOrEqual(40);
    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(25);
    expect(ORAL_QUESTIONS.length).toBeGreaterThanOrEqual(20);
    expect(ERROR_DETECTION_ITEMS.length).toBeGreaterThanOrEqual(30);
    expect(EXAM_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(STORIES.length).toBe(6);
  });

  it('no tiene identificadores ni enunciados duplicados en preguntas MCQ y V/F', () => {
    const mcqIds = new Set(ALL_MCQ_QUESTIONS.map((q) => q.id));
    expect(mcqIds.size).toBe(ALL_MCQ_QUESTIONS.length);

    const mcqPrompts = new Set(ALL_MCQ_QUESTIONS.map((q) => q.prompt.trim().toLowerCase()));
    expect(mcqPrompts.size).toBe(ALL_MCQ_QUESTIONS.length);

    const tfIds = new Set(TRUE_FALSE_QUESTIONS.map((q) => q.id));
    expect(tfIds.size).toBe(TRUE_FALSE_QUESTIONS.length);

    const tfStatements = new Set(
      TRUE_FALSE_QUESTIONS.map((q) => q.statement.trim().toLowerCase())
    );
    expect(tfStatements.size).toBe(TRUE_FALSE_QUESTIONS.length);
  });

  it('distribuye equilibradamente las posiciones correctas (A/B/C/D) en MCQ', () => {
    const counts = [0, 0, 0, 0];
    for (const q of ALL_MCQ_QUESTIONS) {
      counts[q.correctIndex] += 1;
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
    }
    const total = ALL_MCQ_QUESTIONS.length;
    for (const c of counts) {
      const ratio = c / total;
      expect(ratio).toBeGreaterThanOrEqual(0.18);
      expect(ratio).toBeLessThanOrEqual(0.32);
    }
  });

  it('mantiene equilibrio razonable entre afirmaciones Verdaderas y Falsas', () => {
    const trues = TRUE_FALSE_QUESTIONS.filter((q) => q.isTrue).length;
    const falses = TRUE_FALSE_QUESTIONS.length - trues;
    expect(trues).toBeGreaterThanOrEqual(25);
    expect(falses).toBeGreaterThanOrEqual(25);
  });
});
