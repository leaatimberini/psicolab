import { describe, it, expect } from 'vitest';
import { MODULES } from '@/content/modules/modulesData';
import { MODULE_CAPSULES } from '@/content/modules/capsulesData';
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
  ALL_OPEN_QUESTIONS,
  ERROR_DETECTION_ITEMS,
  EXAM_TEMPLATES,
} from '@/content/questions';
import {
  GLOSSARY_ENTRIES,
  MIND_MAP_NODES,
  MIND_MAP_EDGES,
} from '@/content/references/glossaryAndMap';

describe('Auditoría Académica del Banco y Contenidos', () => {
  it('cubre los 8 módulos obligatorios (7 bibliográficos + integrador)', () => {
    expect(MODULES).toHaveLength(8);
    for (const mod of MODULES) {
      const concepts = ALL_CONCEPTS.filter((c) => c.moduleId === mod.id);
      expect(concepts.length).toBeGreaterThanOrEqual(2);
      const capsule = MODULE_CAPSULES[mod.id];
      expect(capsule).toBeDefined();
      expect(capsule.scenes).toHaveLength(4);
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

  it('valida el glosario expandido (términos únicos, módulos válidos y nota de Edgar Morín)', () => {
    const moduleIds = new Set(MODULES.map((m) => m.id));

    expect(GLOSSARY_ENTRIES.length).toBeGreaterThanOrEqual(35);
    const terms = new Set(GLOSSARY_ENTRIES.map((g) => g.term.trim().toLowerCase()));
    expect(terms.size).toBe(GLOSSARY_ENTRIES.length);

    for (const entry of GLOSSARY_ENTRIES) {
      expect(moduleIds.has(entry.moduleId)).toBe(true);
    }

    const morinSpellingNote = GLOSSARY_ENTRIES.find((g) =>
      g.pdfNote?.includes('Edgar Morín')
    );
    expect(morinSpellingNote).toBeDefined();
  });

  it('valida integridad estructural del mapa mental (nodos, n-m8-ejes y aristas e1..e11)', () => {
    const moduleIds = new Set(MODULES.map((m) => m.id));
    const conceptIds = new Set(ALL_CONCEPTS.map((c) => c.id));

    const nodeIds = new Set(MIND_MAP_NODES.map((n) => n.id));
    expect(nodeIds.size).toBe(MIND_MAP_NODES.length);
    expect(nodeIds.has('n-m8-ejes')).toBe(true);

    for (const node of MIND_MAP_NODES) {
      expect(moduleIds.has(node.moduleId)).toBe(true);
      if (node.conceptId) {
        expect(conceptIds.has(node.conceptId)).toBe(true);
      }
    }

    const edgeIds = new Set(MIND_MAP_EDGES.map((e) => e.id));
    expect(edgeIds.size).toBe(MIND_MAP_EDGES.length);
    for (let i = 1; i <= 11; i += 1) {
      expect(edgeIds.has(`e${i}`)).toBe(true);
    }

    for (const edge of MIND_MAP_EDGES) {
      expect(nodeIds.has(edge.from)).toBe(true);
      expect(nodeIds.has(edge.to)).toBe(true);
    }
  });

  it('garantiza unicidad de IDs e integridad referencial de moduleId y conceptId en todos los bancos', () => {
    const moduleIds = new Set(MODULES.map((m) => m.id));
    const conceptIds = new Set(ALL_CONCEPTS.map((c) => c.id));

    const assertUniqueIdsAndRefs = (
      items: ReadonlyArray<{ id: string; moduleId: string; conceptId?: string }>
    ) => {
      const ids = new Set(items.map((item) => item.id));
      expect(ids.size).toBe(items.length);
      for (const item of items) {
        expect(moduleIds.has(item.moduleId as (typeof MODULES)[number]['id'])).toBe(true);
        if (item.conceptId !== undefined) {
          expect(conceptIds.has(item.conceptId)).toBe(true);
        }
      }
    };

    assertUniqueIdsAndRefs(ALL_MCQ_QUESTIONS);
    assertUniqueIdsAndRefs(TRUE_FALSE_QUESTIONS);
    assertUniqueIdsAndRefs(FLASHCARDS);
    assertUniqueIdsAndRefs(CASE_STUDIES);
    assertUniqueIdsAndRefs(STORIES);
    assertUniqueIdsAndRefs(ALL_OPEN_QUESTIONS);
    assertUniqueIdsAndRefs(ERROR_DETECTION_ITEMS);

    const templateIds = new Set(EXAM_TEMPLATES.map((t) => t.id));
    expect(templateIds.size).toBe(EXAM_TEMPLATES.length);
    for (const tpl of EXAM_TEMPLATES) {
      expect(tpl.moduleIds.length).toBeGreaterThan(0);
      for (const mId of tpl.moduleIds) {
        expect(moduleIds.has(mId)).toBe(true);
      }
    }
  });
});
