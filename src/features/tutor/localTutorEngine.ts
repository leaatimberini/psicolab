import { ALL_CONCEPTS } from '@/content/concepts';
import { GLOSSARY_ENTRIES } from '@/content/references/glossaryAndMap';
import { STORIES } from '@/content/stories/storiesData';
import { ALL_MCQ_QUESTIONS, ORAL_QUESTIONS } from '@/content/questions';
import type { Concept } from '@/types/academic';

export type TutorQuickAction =
  | 'facil'
  | 'otra_manera'
  | 'ejemplo'
  | 'historia'
  | 'comparar'
  | 'preguntas'
  | 'oral'
  | 'parcial'
  | 'relacionar';

export interface TutorResponse {
  text: string;
  references: string[];
  suggestedConceptId?: string;
  suggestedModuleId?: string;
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function findBestConcept(query: string): Concept | null {
  const q = normalize(query);
  const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
  if (tokens.length === 0) return null;

  let best: { concept: Concept; score: number } | null = null;

  for (const c of ALL_CONCEPTS) {
    const haystack = normalize(
      `${c.title} ${c.author} ${c.tags.join(' ')} ${c.level1Simple} ${c.level2Academic}`
    );
    let score = 0;
    for (const t of tokens) {
      if (normalize(c.title).includes(t)) score += 6;
      if (normalize(c.author).includes(t)) score += 5;
      if (c.tags.some((tag) => normalize(tag).includes(t))) score += 4;
      if (haystack.includes(t)) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { concept: c, score };
    }
  }

  return best && best.score >= 3 ? best.concept : null;
}

export function answerTutorQuery(
  query: string,
  action?: TutorQuickAction,
  contextConceptId?: string
): TutorResponse {
  const matched =
    findBestConcept(query) ??
    (contextConceptId ? ALL_CONCEPTS.find((c) => c.id === contextConceptId) ?? null : null);

  if (action === 'oral') {
    const pool = matched
      ? ORAL_QUESTIONS.filter((q) => q.moduleId === matched.moduleId)
      : ORAL_QUESTIONS;
    const picked = pool[Math.floor(Date.now() / 1000) % pool.length] ?? ORAL_QUESTIONS[0];
    return {
      text: `Simulación de pregunta oral (${picked.author}):\n\n«${picked.prompt}»\n\nIntentá responderla en voz alta primero. Puntos clave que no pueden faltar: ${picked.essentialConcepts.join(', ')}.\n\nRespuesta orientativa: ${picked.modelAnswer}`,
      references: [`${picked.author} (${picked.reference})`],
      suggestedConceptId: picked.conceptId,
      suggestedModuleId: picked.moduleId,
    };
  }

  if (action === 'preguntas') {
    const pool = matched
      ? ALL_MCQ_QUESTIONS.filter((q) => q.moduleId === matched.moduleId)
      : ALL_MCQ_QUESTIONS;
    const q = pool[Math.floor(Date.now() / 1000) % pool.length] ?? ALL_MCQ_QUESTIONS[0];
    return {
      text: `Pregunta de autoevaluación (${q.author}):\n\n${q.prompt}\n\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\n\nRespuesta correcta: ${String.fromCharCode(65 + q.correctIndex)}. ${q.explanation}`,
      references: [`${q.author} (${q.reference})`],
      suggestedConceptId: q.conceptId,
      suggestedModuleId: q.moduleId,
    };
  }

  if (!matched) {
    const gloss = GLOSSARY_ENTRIES.find((g) =>
      normalize(`${g.term} ${g.author}`).includes(normalize(query))
    );
    if (gloss) {
      return {
        text: `${gloss.term} (${gloss.author}):\n\nEn fácil: ${gloss.simpleDefinition}\n\nDefinición académica: ${gloss.academicDefinition}`,
        references: [`Glosario verificado — ${gloss.author}`],
        suggestedModuleId: gloss.moduleId,
      };
    }

    return {
      text: 'No encontré ese tema específico en el corpus verificado del apunte de Teorías y Sistemas Psicológicos II. Para no inventar información, probá nombrando un autor o concepto del programa (por ejemplo: Morin, complejidad, Chamorro, Pozo, Agenda Griega, Habitación China, Colombo, gesto de señalar, Klimovsky, Kuhn débil/fuerte, Wertsch o ZDP).',
      references: ['Corpus verificado: resumen parcial- tysp2.docx.pdf (págs. 1–9)'],
    };
  }

  if (action === 'facil' || action === 'otra_manera') {
    return {
      text: `Explicación clara de «${matched.title}» (${matched.author}):\n\n${matched.level1Simple}\n\nDiferencia clave para no confundirlo: ${matched.level6Transfer.distinguishFrom}`,
      references: [`${matched.author} (${matched.pdfReference})`],
      suggestedConceptId: matched.id,
      suggestedModuleId: matched.moduleId,
    };
  }

  if (action === 'ejemplo') {
    const examples = matched.level3Examples
      .map((ex) => `• ${ex.context}: ${ex.text}`)
      .join('\n');
    return {
      text: `Ejemplos aplicados de «${matched.title}»:\n\n${examples}`,
      references: [`${matched.author} (${matched.pdfReference})`, 'Ejemplos didácticos originales'],
      suggestedConceptId: matched.id,
      suggestedModuleId: matched.moduleId,
    };
  }

  if (action === 'historia') {
    const story =
      STORIES.find((s) => s.moduleId === matched.moduleId) ?? STORIES[0];
    return {
      text: `Para entenderlo con una historia, te recomiendo «Historia ${story.number}: ${story.title}» (${story.author}).\n\nSíntesis: ${story.theoreticalExplanation}\n\nPodés recorrer sus escenas interactivas completas en la sección PsicoHistorias.`,
      references: [`PsicoHistorias — ${story.title}`, `${matched.pdfReference}`],
      suggestedConceptId: matched.id,
      suggestedModuleId: matched.moduleId,
    };
  }

  if (action === 'comparar' || action === 'relacionar') {
    const conns = matched.level4Connections
      .map(
        (c) =>
          `• Con ${c.targetLabel} (${c.author}) [${c.relationType.replace('_', ' ')}]: ${c.explanation}`
      )
      .join('\n');
    return {
      text: `Relaciones y comparaciones desde «${matched.title}»:\n\n${conns || 'Podés explorar los 4 ejes integradores completos en el Módulo 8.'}`,
      references: [`${matched.author} (${matched.pdfReference})`, 'Módulo 8 — Relación entre autores'],
      suggestedConceptId: matched.id,
      suggestedModuleId: matched.moduleId,
    };
  }

  if (action === 'parcial') {
    const g = matched.level5ExamGuide;
    return {
      text: `Cómo responder «${matched.title}» en el parcial:\n\nPosible consigna: ${g.question}\n\nRespuesta breve: ${g.shortAnswer}\n\nConceptos indispensables: ${g.keyConcepts.join(' · ')}\n\nErrores frecuentes a evitar: ${g.commonMistakes.join(' / ')}`,
      references: [`${matched.author} (${matched.pdfReference})`],
      suggestedConceptId: matched.id,
      suggestedModuleId: matched.moduleId,
    };
  }

  // Default balanced academic + friendly answer
  return {
    text: `${matched.title} (${matched.author})\n\nEn palabras simples: ${matched.level1Simple}\n\nEn términos académicos: ${matched.level2Academic}`,
    references: [
      `${matched.author} (${matched.pdfReference})`,
      ...(matched.bibliographicNote ? [matched.bibliographicNote] : []),
    ],
    suggestedConceptId: matched.id,
    suggestedModuleId: matched.moduleId,
  };
}
