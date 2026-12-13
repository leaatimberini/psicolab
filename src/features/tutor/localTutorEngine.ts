import { ALL_CONCEPTS } from '@/content/concepts';
import { GLOSSARY_ENTRIES } from '@/content/references/glossaryAndMap';
import { STORIES } from '@/content/stories/storiesData';
import {
  ALL_MCQ_QUESTIONS,
  ALL_OPEN_QUESTIONS,
  ORAL_QUESTIONS,
} from '@/content/questions';
import type { Concept, ConceptConnection, OpenQuestion } from '@/types/academic';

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

const COMPARATIVE_MARKER_REGEX =
  /\b(diferencia\w*|distingu\w*|compar\w*|relacion\w*|vs|entre|frente a)\b/;

const SHORT_MEANINGFUL_TOKENS = new Set([
  'vs',
  'zdp',
  'pi',
  'fps',
  'fpe',
  'mit',
]);

const STOPWORDS = new Set([
  'que',
  'como',
  'cual',
  'cuales',
  'entre',
  'sobre',
  'para',
  'por',
  'con',
  'sin',
  'una',
  'uno',
  'unos',
  'unas',
  'las',
  'los',
  'del',
  'desde',
  'hacia',
  'segun',
  'son',
  'esta',
  'esto',
  'ese',
  'esa',
  'sus',
  'mas',
  'pero',
  'muy',
  'bien',
  'mal',
  'diferencia',
  'diferencias',
  'diferenciar',
  'distinguir',
  'distincion',
  'comparar',
  'comparacion',
  'relacion',
  'relacionar',
  'vs',
  'frente',
]);

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function extractQueryFeatures(query: string): {
  contentTokens: string[];
  isComparative: boolean;
} {
  const q = normalize(query.trim());
  const isComparative = COMPARATIVE_MARKER_REGEX.test(q);
  const rawTokens = q
    .replace(/[¿?¡!.,;:()«»"']/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 || SHORT_MEANINGFUL_TOKENS.has(t));
  const contentTokens = Array.from(
    new Set(rawTokens.filter((t) => !STOPWORDS.has(t)))
  );
  return { contentTokens, isComparative };
}

function containsToken(normalizedText: string, token: string): boolean {
  if (token.length <= 3) {
    const re = new RegExp(`(?:^|[^a-z0-9])${token}(?:$|[^a-z0-9])`);
    if (re.test(normalizedText)) return true;
    if (token === 'pi') {
      return normalizedText.includes('procesamiento de informacion');
    }
    if (token === 'zdp') {
      return normalizedText.includes('zona de desarrollo proximo');
    }
    if (token === 'fpe') {
      return normalizedText.includes('funciones psicologicas elementales');
    }
    if (token === 'fps') {
      return normalizedText.includes('funciones psicologicas superiores');
    }
    return false;
  }
  if (normalizedText.includes(token)) return true;
  if (
    token.length >= 6 &&
    token.endsWith('s') &&
    normalizedText.includes(token.slice(0, -1))
  ) {
    return true;
  }
  return false;
}

function findBestConcept(contentTokens: string[]): Concept | null {
  if (contentTokens.length === 0) return null;

  let best: { concept: Concept; score: number } | null = null;

  for (const c of ALL_CONCEPTS) {
    const titleNorm = normalize(c.title);
    const authorNorm = normalize(c.author);
    const tagsNorm = c.tags.map((tag) => normalize(tag));
    const haystack = normalize(
      `${c.title} ${c.author} ${c.tags.join(' ')} ${c.level1Simple} ${c.level2Academic}`
    );
    let score = 0;
    for (const t of contentTokens) {
      if (containsToken(titleNorm, t)) score += 6;
      if (containsToken(authorNorm, t)) score += 5;
      if (tagsNorm.some((tag) => containsToken(tag, t))) score += 4;
      if (containsToken(haystack, t)) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { concept: c, score };
    }
  }

  return best && best.score >= 3 ? best.concept : null;
}

function findSupportingConcepts(contentTokens: string[]): Concept[] {
  const found: Concept[] = [];
  const seen = new Set<string>();
  for (const t of contentTokens) {
    const single = findBestConcept([t]);
    if (single && !seen.has(single.id)) {
      seen.add(single.id);
      found.push(single);
    }
  }
  return found.slice(0, 3);
}

function findBestOpenQuestion(
  contentTokens: string[],
  isComparative: boolean
): { question: OpenQuestion; score: number; matchedCount: number } | null {
  if (contentTokens.length === 0) return null;
  const minMatched = Math.min(2, contentTokens.length);
  let best: { question: OpenQuestion; score: number; matchedCount: number } | null =
    null;

  for (const oq of ALL_OPEN_QUESTIONS) {
    const authorNorm = normalize(oq.author);
    const promptNorm = normalize(oq.prompt);
    const essentialsNorm = normalize(oq.essentialConcepts.join(' '));
    const answerNorm = normalize(oq.modelAnswer);
    const combined = `${authorNorm} ${promptNorm} ${essentialsNorm} ${answerNorm}`;

    let matchedCount = 0;
    let score = 0;
    for (const t of contentTokens) {
      if (containsToken(combined, t)) {
        matchedCount += 1;
      }
      if (containsToken(authorNorm, t)) score += 8;
      if (containsToken(promptNorm, t)) score += 6;
      if (containsToken(essentialsNorm, t)) score += 4;
      if (containsToken(answerNorm, t)) score += 2;
    }

    if (matchedCount < minMatched) continue;

    if (isComparative) {
      if (oq.kind === 'author_relation') score += 5;
      else if (oq.kind === 'development') score += 2;
      if (
        COMPARATIVE_MARKER_REGEX.test(promptNorm) ||
        COMPARATIVE_MARKER_REGEX.test(authorNorm)
      ) {
        score += 3;
      }
    }

    if (
      score >= 10 &&
      (!best ||
        matchedCount > best.matchedCount ||
        (matchedCount === best.matchedCount && score > best.score))
    ) {
      best = { question: oq, score, matchedCount };
    }
  }

  return best;
}

function findBestDistinction(contentTokens: string[]): {
  concept: Concept;
  connection?: ConceptConnection;
  score: number;
  matchedCount: number;
} | null {
  if (contentTokens.length === 0) return null;
  const minMatched = Math.min(2, contentTokens.length);
  let best: {
    concept: Concept;
    connection?: ConceptConnection;
    score: number;
    matchedCount: number;
  } | null = null;

  for (const c of ALL_CONCEPTS) {
    const titleNorm = normalize(c.title);
    const authorNorm = normalize(c.author);
    const distNorm = normalize(c.level6Transfer.distinguishFrom);
    const baseCombined = `${titleNorm} ${authorNorm} ${distNorm}`;

    let baseMatched = 0;
    let baseScore = 0;
    for (const t of contentTokens) {
      if (containsToken(baseCombined, t)) baseMatched += 1;
      if (containsToken(titleNorm, t)) baseScore += 6;
      if (containsToken(distNorm, t)) baseScore += 5;
      if (containsToken(authorNorm, t)) baseScore += 3;
    }

    if (
      baseMatched >= minMatched &&
      baseScore >= 10 &&
      (!best ||
        baseMatched > best.matchedCount ||
        (baseMatched === best.matchedCount && baseScore > best.score))
    ) {
      best = { concept: c, score: baseScore, matchedCount: baseMatched };
    }

    for (const conn of c.level4Connections) {
      const targetNorm = normalize(`${conn.targetLabel} ${conn.author}`);
      const expNorm = normalize(conn.explanation);
      const connCombined = `${baseCombined} ${targetNorm} ${expNorm}`;
      let connMatched = 0;
      let connScore = 0;
      for (const t of contentTokens) {
        if (containsToken(connCombined, t)) connMatched += 1;
        if (containsToken(titleNorm, t) || containsToken(targetNorm, t)) {
          connScore += 6;
        }
        if (containsToken(expNorm, t) || containsToken(distNorm, t)) {
          connScore += 4;
        }
      }
      if (conn.relationType === 'diferencia_teorica') connScore += 2;
      if (
        connMatched >= minMatched &&
        connScore >= 10 &&
        (!best ||
          connMatched > best.matchedCount ||
          (connMatched === best.matchedCount && connScore > best.score))
      ) {
        best = {
          concept: c,
          connection: conn,
          score: connScore,
          matchedCount: connMatched,
        };
      }
    }
  }

  return best;
}

export function answerTutorQuery(
  query: string,
  action?: TutorQuickAction,
  contextConceptId?: string,
  turnIndex?: number
): TutorResponse {
  const { contentTokens, isComparative } = extractQueryFeatures(query);
  const matchedFromQuery = findBestConcept(contentTokens);
  const matched =
    matchedFromQuery ??
    (contextConceptId
      ? ALL_CONCEPTS.find((c) => c.id === contextConceptId) ?? null
      : null);

  const rotationSeed =
    typeof turnIndex === 'number' && Number.isFinite(turnIndex)
      ? Math.abs(Math.trunc(turnIndex))
      : Math.floor(Date.now() / 1000);

  if (action === 'oral') {
    const modulePool = matched
      ? ORAL_QUESTIONS.filter((q) => q.moduleId === matched.moduleId)
      : ORAL_QUESTIONS;
    const pool =
      modulePool.length > 1
        ? modulePool
        : modulePool.length === 1
          ? [
              modulePool[0],
              ...ORAL_QUESTIONS.filter((q) => q.id !== modulePool[0].id),
            ]
          : ORAL_QUESTIONS;
    const picked = pool[rotationSeed % pool.length] ?? ORAL_QUESTIONS[0];
    return {
      text: `Simulación de pregunta oral (${picked.author}):\n\n«${picked.prompt}»\n\nIntentá responderla en voz alta primero. Puntos clave que no pueden faltar: ${picked.essentialConcepts.join(', ')}.\n\nRespuesta orientativa: ${picked.modelAnswer}`,
      references: [`${picked.author} (${picked.reference})`],
      suggestedConceptId: picked.conceptId,
      suggestedModuleId: picked.moduleId,
    };
  }

  if (action === 'preguntas') {
    const modulePool = matched
      ? ALL_MCQ_QUESTIONS.filter((q) => q.moduleId === matched.moduleId)
      : ALL_MCQ_QUESTIONS;
    const pool = modulePool.length > 0 ? modulePool : ALL_MCQ_QUESTIONS;
    const q = pool[rotationSeed % pool.length] ?? ALL_MCQ_QUESTIONS[0];
    return {
      text: `Pregunta de autoevaluación (${q.author}):\n\n${q.prompt}\n\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\n\nRespuesta correcta: ${String.fromCharCode(65 + q.correctIndex)}. ${q.explanation}`,
      references: [`${q.author} (${q.reference})`],
      suggestedConceptId: q.conceptId,
      suggestedModuleId: q.moduleId,
    };
  }

  // Prioritize verified relational / distinction answers when query is comparative or matches best
  if (
    contentTokens.length > 0 &&
    (isComparative ||
      action === 'comparar' ||
      action === 'relacionar' ||
      !matchedFromQuery)
  ) {
    const bestOpen = findBestOpenQuestion(contentTokens, isComparative);
    const bestDistinction = findBestDistinction(contentTokens);

    if (
      bestOpen &&
      (isComparative || !matchedFromQuery) &&
      (!bestDistinction ||
        bestOpen.matchedCount > bestDistinction.matchedCount ||
        (bestOpen.matchedCount === bestDistinction.matchedCount &&
          bestOpen.score >= bestDistinction.score))
    ) {
      const oq = bestOpen.question;
      const supporting = findSupportingConcepts(contentTokens);
      const refs = Array.from(
        new Set([
          `${oq.author} (${oq.reference})`,
          ...supporting.map((c) => `${c.author} (${c.pdfReference})`),
        ])
      );
      return {
        text: `Distinción y relación (${oq.author}):\n\n${oq.prompt}\n\n${oq.modelAnswer}\n\nPuntos clave: ${oq.essentialConcepts.join(' · ')}.\n\nError frecuente a evitar: ${oq.commonMistakes}`,
        references: refs,
        suggestedConceptId: oq.conceptId,
        suggestedModuleId: oq.moduleId,
      };
    }

    if (bestDistinction && (isComparative || !matchedFromQuery)) {
      const { concept, connection } = bestDistinction;
      const targetConcept = connection?.targetConceptId
        ? ALL_CONCEPTS.find((c) => c.id === connection.targetConceptId)
        : undefined;
      const refs = Array.from(
        new Set([
          `${concept.author} (${concept.pdfReference})`,
          ...(targetConcept
            ? [`${targetConcept.author} (${targetConcept.pdfReference})`]
            : []),
        ])
      );
      const detail = connection
        ? `Relación con ${connection.targetLabel} (${connection.author}): ${connection.explanation}\n\n`
        : '';
      return {
        text: `Distinción clave sobre «${concept.title}» (${concept.author}):\n\n${detail}Para no confundir: ${concept.level6Transfer.distinguishFrom}`,
        references: refs,
        suggestedConceptId: concept.id,
        suggestedModuleId: concept.moduleId,
      };
    }
  }

  if (!matched) {
    const normalizedQuery = normalize(query.trim());
    const gloss =
      contentTokens.length > 0 &&
      (normalizedQuery.length >= 3 ||
        SHORT_MEANINGFUL_TOKENS.has(normalizedQuery)) &&
      !STOPWORDS.has(normalizedQuery)
        ? GLOSSARY_ENTRIES.find((g) => {
            const hay = normalize(`${g.term} ${g.author}`);
            return (
              (normalizedQuery.length >= 4 && hay.includes(normalizedQuery)) ||
              contentTokens.every((t) => containsToken(hay, t))
            );
          })
        : undefined;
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
      text: `Relaciones y comparaciones desde «${matched.title}»:\n\n${conns || 'Podés explorar los 4 ejes integradores completos en el Módulo 8.'}\n\nDistinción clave: ${matched.level6Transfer.distinguishFrom}`,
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
