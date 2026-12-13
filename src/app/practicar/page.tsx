'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Gamepad2,
  Layers,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  ALL_MCQ_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  ERROR_DETECTION_ITEMS,
} from '@/content/questions';
import { useProgress } from '@/features/progress/ProgressContext';
import { deterministicShuffle } from '@/lib/utils';
import type { MCQQuestion } from '@/types/academic';
import type { ConceptProgress } from '@/types/learning';

type GameId =
  | 'quien-lo-dijo'
  | 'duelo-teorias'
  | 'conecta-conceptos'
  | 'verdadero-falso'
  | 'completa-teoria'
  | 'ordena-proceso'
  | 'memotest'
  | 'detective-errores'
  | 'respuesta-perfecta'
  | 'desafio-rapido'
  | 'batalla-final';

const GAMES_META: { id: GameId; title: string; desc: string }[] = [
  { id: 'quien-lo-dijo', title: '1. ¿Quién lo dijo?', desc: 'Identificá el autor o corriente detrás de cada concepto.' },
  { id: 'duelo-teorias', title: '2. Duelo de teorías', desc: 'Compará dos perspectivas epistemológicas clave.' },
  { id: 'conecta-conceptos', title: '3. Conectá los conceptos', desc: 'Emparejá conceptos y autores en 2 rondas por teclado o toque.' },
  { id: 'verdadero-falso', title: '4. Verdadero o falso', desc: '100 afirmaciones verificadas con explicación inmediata.' },
  { id: 'completa-teoria', title: '5. Completá la teoría', desc: 'Elegí el término académico exacto faltante.' },
  { id: 'ordena-proceso', title: '6. Ordená el proceso', desc: 'Secuenciá doble formación, regulación y cambio científico.' },
  { id: 'memotest', title: '7. Memotest psicológico', desc: 'Encontrá pares en 2 tableros rotativos de concepto y autor.' },
  { id: 'detective-errores', title: '8. Detective de errores', desc: '30 frases con errores deliberados para detectar y corregir.' },
  { id: 'respuesta-perfecta', title: '9. La respuesta perfecta', desc: 'Armá respuestas de parcial en 4 consignas integradoras.' },
  { id: 'desafio-rapido', title: '10. Desafío rápido', desc: 'Sesión corta adaptativa priorizando tus temas débiles.' },
  { id: 'batalla-final', title: '11. Batalla final', desc: 'Evaluación lúdica integradora de los 8 módulos.' },
];

const QUIEN_ITEMS = [
  { quote: '«La palabra complejidad no es una explicación, sino una dificultad para explicar.»', answer: 'Edgar Morin', options: ['Edgar Morin', 'Thomas Kuhn', 'James Wertsch', 'Jerry Fodor'] },
  { quote: '«El aprendizaje asociativo está en la base del aprendizaje por reestructuración.»', answer: 'Juan Ignacio Pozo', options: ['Juan Ignacio Pozo', 'Platón', 'Chelpanov', 'John Searle'] },
  { quote: '«Toda función superior aparece primero en el plano interpsicológico y luego en el intrapsicológico.»', answer: 'Lev Vygotsky (Colombo)', options: ['Lev Vygotsky (Colombo)', 'Edgar Morin', 'Gregorio Klimovsky', 'George Miller'] },
  { quote: '«Rechazo del autismo conceptual y transición hacia la cultura de la comprensión.»', answer: 'Chamorro Martín', options: ['Chamorro Martín', 'Aristóteles', 'Newell y Simon', 'Pavlov'] },
  { quote: '«Distinción entre Kuhn débil (histórico-metodológico) y Kuhn fuerte (inconmensurabilidad absoluta).»', answer: 'Gregorio Klimovsky', options: ['Gregorio Klimovsky', 'James Wertsch', 'Edgar Morin', 'Juan Ignacio Pozo'] },
  { quote: '«Cuatro dominios genéticos y principio de descontextualización de los instrumentos de mediación.»', answer: 'James V. Wertsch', options: ['James V. Wertsch', 'John Searle', 'Chamorro Martín', 'Noam Chomsky'] },
  { quote: '«En la Habitación China se manipulan símbolos siguiendo reglas sintácticas formales sin comprender su significado.»', answer: 'John Searle (en Pozo)', options: ['John Searle (en Pozo)', 'Jerry Fodor', 'Edgar Morin', 'María Elena Colombo'] },
  { quote: '«Los conceptos básicos ya vienen determinados innatamente en módulos mentales autónomos ("funcionarúnculi").»', answer: 'Jerry Fodor (en Pozo)', options: ['Jerry Fodor (en Pozo)', 'Lev Vygotsky', 'Aristóteles', 'Chamorro Martín'] },
  { quote: '«Durante la ciencia normal los investigadores resuelven enigmas bajo un paradigma invisible, como un par de anteojos.»', answer: 'Thomas Kuhn', options: ['Thomas Kuhn', 'Edgar Morin', 'Juan Ignacio Pozo', 'James V. Wertsch'] },
  { quote: '«La mente al nacer es una tabula rasa en la que las ideas se enlazan por contigüidad, similitud y contraste.»', answer: 'Aristóteles (Agenda Griega)', options: ['Aristóteles (Agenda Griega)', 'Platón (Agenda Griega)', 'Immanuel Kant', 'John Searle'] },
];

const DUELO_ITEMS = [
  { pair: 'Morin vs. Paradigma de la Simplicidad', clue: 'Enseña a «pensar separado», aislando disciplinas y reduciendo el todo a partes elementales.', sideA: 'Epistemología de la Complejidad', sideB: 'Paradigma de la Simplicidad', correct: 'B' },
  { pair: 'Asociacionismo vs. Constructivismo', clue: 'El conocimiento es la interacción entre nueva información y conocimientos previos (mapa de Borges).', sideA: 'Asociacionismo', sideB: 'Constructivismo', correct: 'B' },
  { pair: 'Mecanicismo vs. Organicismo', clue: 'Sujeto reproductivo/estático, elementismo, origen externo y cambio cuantitativo.', sideA: 'Mecanicismo', sideB: 'Organicismo', correct: 'A' },
  { pair: 'Racionalismo vs. Empirismo', clue: 'La mente al nacer es una tabula rasa organizada por contigüidad, similitud y contraste.', sideA: 'Racionalismo (Platón)', sideB: 'Empirismo (Aristóteles)', correct: 'B' },
  { pair: 'Máquina trivial vs. Máquina viva', clue: 'Rejuvenece mediante renovación constante («vivir de muerte, morir de vida») y aprovecha el desorden.', sideA: 'Máquina trivial', sideB: 'Máquina viva', correct: 'B' },
  { pair: 'Ciencia normal vs. Revolución científica', clue: 'Resolución de enigmas bajo un paradigma invisible sin cuestionar sus supuestos básicos.', sideA: 'Ciencia normal', sideB: 'Revolución científica', correct: 'A' },
  { pair: 'FPE vs. FPS', clue: 'De origen social, control voluntario, realización consciente y mediación semiótica.', sideA: 'Funciones Elementales (FPE)', sideB: 'Funciones Superiores (FPS)', correct: 'B' },
];

const CONECTA_ROUNDS = [
  [
    { id: 'p1', left: 'Principio Hologramático', right: 'El todo está en la parte (Morin)' },
    { id: 'p2', left: 'Habitación China', right: 'Sintaxis sin semántica (Searle / Pozo)' },
    { id: 'p3', left: 'Gesto de señalar', right: 'Doble formación e interiorización (Colombo)' },
    { id: 'p4', left: 'Zona de Desarrollo Próximo', right: 'Distancia entre nivel real y potencial (Wertsch)' },
    { id: 'p5', left: 'Kuhn Fuerte', right: 'Inconmensurabilidad absoluta (Klimovsky)' },
  ],
  [
    { id: 'p6', left: 'Autismo conceptual', right: 'Aislamiento teórico respecto de la cultura (Chamorro)' },
    { id: 'p7', left: 'Integración jerárquica', right: 'Asociar sostiene la reestructuración (Pozo)' },
    { id: 'p8', left: 'Herramientas vs. Signos', right: 'Orientación externa vs. autorregulación interna (Colombo)' },
    { id: 'p9', left: 'Descontextualización', right: 'Uso de signos sin objeto presente (Wertsch)' },
    { id: 'p10', left: 'Programa vs. Estrategia', right: 'Receta rígida vs. acción en la incertidumbre (Morin)' },
  ],
];

const COMPLETA_ITEMS = [
  { sentence: 'El todo es menos que la suma de las partes porque la organización impone _______ e inhibiciones.', answer: 'constricciones', choices: ['constricciones', 'anomalías', 'herramientas', 'asimilaciones'] },
  { sentence: 'Pozo caracteriza al Procesamiento de Información como _______ computacional.', answer: 'asociacionismo', choices: ['asociacionismo', 'organicismo', 'materialismo', 'holismo'] },
  { sentence: 'La historia sociocultural se rige por el principio de _______ de los instrumentos de mediación.', answer: 'descontextualización', choices: ['descontextualización', 'equipotencialidad', 'correspondencia', 'conversión'] },
  { sentence: 'Las _______ están orientadas externamente para transformar objetos físicos; los signos se orientan internamente.', answer: 'herramientas', choices: ['herramientas', 'emergencias', 'matrices', 'anomalías'] },
  { sentence: 'Chamorro Martín cita la contradicción esencial de _______ para fundar libertad, responsabilidad, ética y dignidad.', answer: 'Erich Fromm', choices: ['Erich Fromm', 'John Searle', 'Niels Bohr', 'George Miller'] },
];

const ORDER_SEQUENCES = [
  {
    title: 'Desarrollo del gesto de señalar (Colombo)',
    note: 'Secuencia genética clásica de la doble formación.',
    correctOrder: [
      'Intento fallido de alcanzar un objeto (asimiento)',
      'La madre interpreta el movimiento como indicación (plano interpsicológico)',
      'El niño interioriza la relación en un gesto consciente (plano intrapsicológico)',
    ],
  },
  {
    title: 'Tres planos de regulación de la conducta (Colombo)',
    note: 'Transición evolutiva hacia la autorregulación semiótica.',
    correctOrder: [
      'Regulación externa (plano objetivo: estímulos directos)',
      'Regulación intersubjetiva (asistida socialmente por adultos)',
      'Regulación intrasubjetiva (autorregulación consciente)',
    ],
  },
  {
    title: 'Dinámica del cambio científico (Kuhn / Klimovsky)',
    note: 'Aclaración importante: no es una secuencia rígida obligatoria (no toda anomalía produce crisis ni revolución).',
    correctOrder: [
      'Ciencia normal bajo un paradigma consensuado',
      'Acumulación de anomalías persistentes y graves',
      'Crisis científica y debates metodológico-filosóficos',
      'Revolución científica (conversión a un nuevo paradigma)',
    ],
  },
];

const MEMOTEST_BOARDS = [
  {
    title: 'Tablero 1: Tradiciones y mediación',
    seed: 42,
    pairs: [
      { key: 'a', text: 'Tabula rasa' },
      { key: 'a', text: 'Aristóteles (Empirismo)' },
      { key: 'b', text: 'Mapa de Borges' },
      { key: 'b', text: 'Modelos interpretativos (Pozo)' },
      { key: 'c', text: 'Invisibilidad del paradigma' },
      { key: 'c', text: 'Par de anteojos (Kuhn)' },
      { key: 'd', text: 'FPS Avanzadas' },
      { key: 'd', text: 'Lectoescritura escolar (Wertsch)' },
    ],
  },
  {
    title: 'Tablero 2: Complejidad, sintaxis y epistemología',
    seed: 99,
    pairs: [
      { key: 'e', text: 'Contradicción esencial' },
      { key: 'e', text: 'Erich Fromm (Chamorro)' },
      { key: 'f', text: 'Habitación China' },
      { key: 'f', text: 'Sintaxis sin semántica (Searle)' },
      { key: 'g', text: 'Kuhn «débil»' },
      { key: 'g', text: 'Fases histórico-metodológicas (Klimovsky)' },
      { key: 'h', text: 'Máquina viva' },
      { key: 'h', text: 'Vivir de muerte, morir de vida (Morin)' },
    ],
  },
];

const RESPUESTA_PROMPTS = [
  {
    id: 'rp-pi',
    prompt:
      'Consigna 1/4: «Explique por qué Pozo llama asociacionismo computacional al Procesamiento de Información». Elegí los 3 bloques correctos:',
    pieces: [
      {
        id: 'c1',
        ok: true,
        text: 'Aunque reemplaza E-R por Input-Output e intercala cajitas mediacionales, mantiene la metateoría asociacionista.',
      },
      {
        id: 'w1',
        ok: false,
        text: 'Rompe totalmente con el conductismo y se ubica en la tradición organicista junto a Vygotsky.',
      },
      {
        id: 'c2',
        ok: true,
        text: 'Además, cae en la paradoja del significado porque sus procesos son puramente sintácticos (Habitación China de Searle).',
      },
      {
        id: 'c3',
        ok: true,
        text: 'Por ejemplo, manipular símbolos con un manual formal produce salidas correctas sin comprensión semántica real.',
      },
    ],
    successMsg:
      '✓ ¡Respuesta de parcial impecable! Integra tesis, paradoja y ejemplo sin caer en la trampa del organicismo.',
    errorMsg:
      '✗ Revisá tu selección: evitá ubicar al Procesamiento de Información en el organicismo e incluí los tres bloques coherentes.',
  },
  {
    id: 'rp-morin',
    prompt:
      'Consigna 2/4: «¿Por qué Morin afirma que un sistema organizado es a la vez más y menos que la suma de sus partes?». Elegí los 3 bloques correctos:',
    pieces: [
      {
        id: 'c1',
        ok: true,
        text: 'Es «más» porque la organización genera cualidades emergentes nuevas que no existen en las partes aisladas.',
      },
      {
        id: 'c2',
        ok: true,
        text: 'Es «menos» porque la organización impone constricciones e inhibiciones que reducen la libertad de los componentes.',
      },
      {
        id: 'w1',
        ok: false,
        text: 'Es «menos» porque los seres vivos son máquinas triviales totalmente predecibles ante cualquier desorden.',
      },
      {
        id: 'c3',
        ok: true,
        text: 'Por ejemplo, la cultura y las normas habilitan lenguaje compartido a la vez que restringen conductas individuales.',
      },
    ],
    successMsg:
      '✓ ¡Excelente! Articulaste emergencias, constricciones y ejemplo sin confundir sistemas vivos con máquinas triviales.',
    errorMsg:
      '✗ Revisá tu selección: distinguí emergencias y constricciones y evitá equiparar seres vivos con máquinas triviales.',
  },
  {
    id: 'rp-colombo',
    prompt:
      'Consigna 3/4: «Explique la Ley Genética General del Desarrollo Cultural (Colombo / Vygotsky)». Elegí los 3 bloques correctos:',
    pieces: [
      {
        id: 'c1',
        ok: true,
        text: 'Toda función psicológica superior aparece dos veces: primero en el plano social (interpsicológico) y luego en el intrapsicológico.',
      },
      {
        id: 'c2',
        ok: true,
        text: 'Esa reconstrucción interna se realiza mediante signos semióticos orientados hacia adentro para autorregular la conducta.',
      },
      {
        id: 'w1',
        ok: false,
        text: 'Tanto herramientas como signos están orientados hacia afuera para transformar objetos físicos sin mediación psicológica.',
      },
      {
        id: 'c3',
        ok: true,
        text: 'El gesto de señalar ilustra cómo un intento fallido de asimiento se vuelve gesto consciente gracias a la interpretación materna.',
      },
    ],
    successMsg:
      '✓ ¡Muy bien! Precisaste doble formación, orientación interna de los signos y el ejemplo del gesto de señalar.',
    errorMsg:
      '✗ Revisá tu selección: recordá que las herramientas se orientan hacia afuera y los signos hacia adentro.',
  },
  {
    id: 'rp-kuhn',
    prompt:
      'Consigna 4/4: «Desarrolle la dinámica del cambio científico en Kuhn y la distinción de Klimovsky». Elegí los 3 bloques correctos:',
    pieces: [
      {
        id: 'c1',
        ok: true,
        text: 'La ciencia normal resuelve enigmas bajo un paradigma consensuado hasta que anomalías graves pueden abrir una crisis y revolución.',
      },
      {
        id: 'w1',
        ok: false,
        text: 'Cualquier anomalía aislada desencadena automáticamente una revolución científica con refutación empírica directa.',
      },
      {
        id: 'c2',
        ok: true,
        text: 'Klimovsky distingue un «Kuhn débil» (sucesión histórico-metodológica) de un «Kuhn fuerte» (inconmensurabilidad absoluta).',
      },
      {
        id: 'c3',
        ok: true,
        text: 'El cambio de paradigma opera como una conversión gestáltica que transforma los «anteojos» con los que se investiga.',
      },
    ],
    successMsg:
      '✓ ¡Impecable! Evitaste el determinismo lineal de las anomalías e integraste la lectura de Klimovsky.',
    errorMsg:
      '✗ Revisá tu selección: recordá que no toda anomalía produce automáticamente una revolución científica.',
  },
];

function buildQuickPool(conceptProgress: Record<string, ConceptProgress>): MCQQuestion[] {
  const weakIds = new Set(
    Object.values(conceptProgress)
      .filter((p) => p.mastery === 'necesita_refuerzo' || p.incorrect > 0)
      .map((p) => p.conceptId)
  );
  const weakQuestions = deterministicShuffle(
    ALL_MCQ_QUESTIONS.filter((q) => weakIds.has(q.conceptId)),
    31
  ).slice(0, 4);
  const seen = new Set(weakQuestions.map((q) => q.id));
  const generalQuestions = deterministicShuffle(ALL_MCQ_QUESTIONS, 77).filter(
    (q) => !seen.has(q.id)
  );
  return [...weakQuestions, ...generalQuestions].slice(0, 8);
}

export default function PracticarPage() {
  const { store, recordPracticeResult, recordGameScore } = useProgress();
  const shouldReduceMotion = useReducedMotion();

  const [activeGame, setActiveGame] = useState<GameId>('quien-lo-dijo');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Locking semantics per game type
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | boolean | null>(null);
  const [solvedRound, setSolvedRound] = useState(false);
  const [revealedError, setRevealedError] = useState(false);

  // Conecta state (2 rounds / 10 pairs)
  const [conectaRound, setConectaRound] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);

  // Order state
  const [seqIdx, setSeqIdx] = useState(0);
  const [userOrder, setUserOrder] = useState<string[]>(() =>
    [...ORDER_SEQUENCES[0].correctOrder].reverse()
  );

  // Memotest state (2 rotating boards + safe timeout ref)
  const [memoBoardIdx, setMemoBoardIdx] = useState(0);
  const currentMemoBoard = MEMOTEST_BOARDS[memoBoardIdx % MEMOTEST_BOARDS.length];
  const memoCards = useMemo(
    () => deterministicShuffle(currentMemoBoard.pairs, currentMemoBoard.seed),
    [currentMemoBoard]
  );
  const [flipped, setFlipped] = useState<number[]>([]);
  const [memoMatched, setMemoMatched] = useState<string[]>([]);
  const memoTimeoutRef = useRef<number | null>(null);

  // Respuesta perfecta state (4 rotating prompts)
  const [rpIdx, setRpIdx] = useState(0);
  const [rpParts, setRpParts] = useState<string[]>([]);

  // Frozen snapshot for Desafío rápido
  const [quickPool, setQuickPool] = useState<MCQQuestion[]>(() =>
    buildQuickPool(store.conceptProgress)
  );

  const batallaPool = useMemo(
    () => deterministicShuffle(ALL_MCQ_QUESTIONS, 2026).slice(0, 12),
    []
  );

  const shuffledConectaRight = useMemo(
    () => deterministicShuffle(CONECTA_ROUNDS[conectaRound], 19 + conectaRound * 17),
    [conectaRound]
  );

  const clearMemoTimeout = () => {
    if (memoTimeoutRef.current !== null) {
      window.clearTimeout(memoTimeoutRef.current);
      memoTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (memoTimeoutRef.current !== null) {
        window.clearTimeout(memoTimeoutRef.current);
        memoTimeoutRef.current = null;
      }
    };
  }, []);

  const switchGame = (g: GameId) => {
    clearMemoTimeout();
    setActiveGame(g);
    setStep(0);
    setScore(0);
    setFeedback(null);
    setSelectedAnswer(null);
    setSolvedRound(false);
    setRevealedError(false);
    setConectaRound(0);
    setSelectedLeft(null);
    setMatchedPairs([]);
    setMemoBoardIdx(0);
    setFlipped([]);
    setMemoMatched([]);
    setRpIdx(0);
    setRpParts([]);
    setSeqIdx(0);
    setUserOrder([...ORDER_SEQUENCES[0].correctOrder].reverse());
    if (g === 'desafio-rapido') {
      setQuickPool(buildQuickPool(store.conceptProgress));
    }
  };

  const moveOrderItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= userOrder.length) return;
    const copy = [...userOrder];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setUserOrder(copy);
  };

  const handleMemoClick = (idx: number) => {
    const card = memoCards[idx];
    if (memoMatched.includes(card.key) || flipped.includes(idx) || flipped.length >= 2) return;
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);
    if (nextFlipped.length === 2) {
      const [a, b] = nextFlipped;
      if (memoCards[a].key === memoCards[b].key) {
        const nextMatched = [...memoMatched, memoCards[a].key];
        setMemoMatched(nextMatched);
        setFlipped([]);
        const nextScore = score + 1;
        setScore(nextScore);
        if (nextMatched.length === 4) {
          recordGameScore('memotest', nextScore);
        }
      } else {
        clearMemoTimeout();
        memoTimeoutRef.current = window.setTimeout(() => {
          setFlipped([]);
          memoTimeoutRef.current = null;
        }, 850);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Práctica Activa y Gamificación Saludable
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            11 Juegos Educativos y Flashcards
          </h1>
          <p className="text-sm text-[var(--fg-secondary)]">
            Sin vidas limitadas ni castigos: cada error te muestra una explicación clara y alimenta
            tu motor de repaso adaptativo.
          </p>
        </div>

        <Link
          href="/practicar/flashcards"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0D9488] text-white font-bold text-xs min-h-11 self-start"
        >
          <Layers className="w-4 h-4" aria-hidden="true" />
          Abrir 150 Flashcards Inteligentes →
        </Link>
      </div>

      {/* Game Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {GAMES_META.map((g) => {
          const best = store.completedGames[g.id];
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => switchGame(g.id)}
              className={`p-3 rounded-2xl border text-left transition-colors space-y-1 ${
                active
                  ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED]'
                  : 'surface-card hover:border-[#7C3AED]'
              }`}
            >
              <div className="flex items-center justify-between">
                <Gamepad2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                {best !== undefined && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-400">
                    <Trophy className="w-3 h-3" aria-hidden="true" /> {best}
                  </span>
                )}
              </div>
              <p className="font-bold text-xs leading-snug">{g.title}</p>
              <p className={`text-[11px] line-clamp-2 ${active ? 'text-slate-200' : 'text-[var(--fg-muted)]'}`}>
                {g.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Game Stage */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">
            {GAMES_META.find((g) => g.id === activeGame)?.title}
          </h2>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="text-[#7C3AED] dark:text-[#A78BFA]">Aciertos: {score}</span>
            <button
              type="button"
              onClick={() => switchGame(activeGame)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] min-h-9"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reiniciar
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGame}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            {/* 1. ¿QUIÉN LO DIJO? (10 quotes) */}
            {activeGame === 'quien-lo-dijo' && (() => {
              const item = QUIEN_ITEMS[step % QUIEN_ITEMS.length];
              const answered = selectedAnswer !== null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[var(--fg-muted)]">
                    Pregunta {(step % QUIEN_ITEMS.length) + 1} de {QUIEN_ITEMS.length}
                  </p>
                  <blockquote className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-base font-bold">
                    {item.quote}
                  </blockquote>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {item.options.map((opt) => {
                      const isChosen = selectedAnswer === opt;
                      const isCorrectOpt = opt === item.answer;
                      const optClass = answered
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isChosen
                          ? 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                          : 'border-[var(--border-subtle)] opacity-60'
                        : 'border-[var(--border-subtle)] hover:border-[#7C3AED]';
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedAnswer(opt);
                            const ok = opt === item.answer;
                            if (ok) {
                              const next = score + 1;
                              setScore(next);
                              recordGameScore('quien-lo-dijo', next);
                              setFeedback('✓ Correcto: identificaste exactamente el autor correspondiente.');
                            } else {
                              setFeedback(`✗ Corresponde a ${item.answer}. Revisá su módulo para consolidarlo.`);
                            }
                          }}
                          className={`p-3.5 rounded-xl border text-left text-sm font-semibold min-h-11 transition-colors disabled:cursor-default ${optClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs font-semibold"
                      >
                        <span>{feedback}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setSelectedAnswer(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white shrink-0 min-h-9"
                        >
                          Siguiente →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 2. DUELO DE TEORÍAS */}
            {activeGame === 'duelo-teorias' && (() => {
              const item = DUELO_ITEMS[step % DUELO_ITEMS.length];
              const answered = selectedAnswer !== null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[#7C3AED]">{item.pair}</p>
                  <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm font-semibold">
                    ¿A cuál de las dos perspectivas corresponde esta formulación? «{item.clue}»
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      { code: 'A', label: item.sideA },
                      { code: 'B', label: item.sideB },
                    ].map((side) => {
                      const isChosen = selectedAnswer === side.code;
                      const isCorrectOpt = side.code === item.correct;
                      const sideClass = answered
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isChosen
                          ? 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                          : 'border-[var(--border-subtle)] opacity-60'
                        : 'border-[var(--border-subtle)] hover:border-[#7C3AED]';
                      return (
                        <button
                          key={side.code}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedAnswer(side.code);
                            const ok = side.code === item.correct;
                            if (ok) {
                              const next = score + 1;
                              setScore(next);
                              recordGameScore('duelo-teorias', next);
                              setFeedback('✓ ¡Bien distinguido! Contrastar perspectivas evita confusiones de parcial.');
                            } else {
                              setFeedback(
                                `✗ Corresponde a ${item.correct === 'A' ? item.sideA : item.sideB}.`
                              );
                            }
                          }}
                          className={`p-4 rounded-xl border font-bold text-sm min-h-12 transition-colors disabled:cursor-default ${sideClass}`}
                        >
                          {side.label}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs font-semibold"
                      >
                        <span>{feedback}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setSelectedAnswer(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white shrink-0 min-h-9"
                        >
                          Siguiente duelo →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 3. CONECTÁ LOS CONCEPTOS (2 rounds / 10 pairs, tap/keyboard accessible) */}
            {activeGame === 'conecta-conceptos' && (() => {
              const currentPairs = CONECTA_ROUNDS[conectaRound];
              const roundCompleted = currentPairs.every((p) => matchedPairs.includes(p.id));
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[var(--fg-secondary)]">
                      Ronda {conectaRound + 1} de {CONECTA_ROUNDS.length} · Tocá o seleccioná con
                      teclado un concepto de la izquierda y luego su definición/autor a la derecha:
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const nextRound = (conectaRound + 1) % CONECTA_ROUNDS.length;
                        setConectaRound(nextRound);
                        setSelectedLeft(null);
                        setFeedback(null);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-bold min-h-9"
                    >
                      Cambiar ronda →
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      {currentPairs.map((p) => {
                        const done = matchedPairs.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={done}
                            onClick={() => setSelectedLeft(p.id)}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-bold min-h-11 transition-colors ${
                              done
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200'
                                : selectedLeft === p.id
                                ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                                : 'surface-card'
                            }`}
                          >
                            {done ? '✓ ' : ''}
                            {p.left}
                          </button>
                        );
                      })}
                    </div>
                    <div className="space-y-2">
                      {shuffledConectaRight.map((p) => {
                        const done = matchedPairs.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={done || !selectedLeft}
                            onClick={() => {
                              if (selectedLeft === p.id) {
                                const next = [...matchedPairs, p.id];
                                setMatchedPairs(next);
                                setSelectedLeft(null);
                                const nextScore = next.length;
                                setScore(nextScore);
                                setFeedback('✓ ¡Conexión correcta!');
                                recordGameScore('conecta-conceptos', nextScore);
                              } else {
                                setFeedback('✗ Todavía no coincide: probá otra relación.');
                                setSelectedLeft(null);
                              }
                            }}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-semibold min-h-11 transition-colors ${
                              done
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200'
                                : 'surface-card hover:border-[#7C3AED] disabled:opacity-60'
                            }`}
                          >
                            {p.right}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <AnimatePresence>
                    {(feedback || roundCompleted) && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs font-bold"
                      >
                        <span>
                          {roundCompleted
                            ? `✓ ¡Ronda ${conectaRound + 1} completada (${matchedPairs.length}/10 pares totales)!`
                            : feedback}
                        </span>
                        {roundCompleted && conectaRound < CONECTA_ROUNDS.length - 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              setConectaRound((r) => r + 1);
                              setSelectedLeft(null);
                              setFeedback(null);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white shrink-0 min-h-9"
                          >
                            Ir a Ronda 2 →
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 4. VERDADERO O FALSO (100 questions) */}
            {activeGame === 'verdadero-falso' && (() => {
              const item = TRUE_FALSE_QUESTIONS[step % TRUE_FALSE_QUESTIONS.length];
              const answered = selectedAnswer !== null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[var(--fg-muted)]">
                    Afirmación {(step % TRUE_FALSE_QUESTIONS.length) + 1} de {TRUE_FALSE_QUESTIONS.length} · {item.author} ({item.reference})
                  </p>
                  <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base font-bold">
                    {item.statement}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { val: true, label: 'Verdadero' },
                      { val: false, label: 'Falso' },
                    ].map((btn) => {
                      const isChosen = selectedAnswer === btn.val;
                      const isCorrectOpt = btn.val === item.isTrue;
                      const btnClass = answered
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isChosen
                          ? 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                          : 'border-[var(--border-subtle)] opacity-60'
                        : 'border-[var(--border-subtle)] hover:border-[#7C3AED]';
                      return (
                        <button
                          key={btn.label}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedAnswer(btn.val);
                            const ok = btn.val === item.isTrue;
                            recordPracticeResult({
                              questionId: item.id,
                              conceptId: item.conceptId,
                              moduleId: item.moduleId,
                              isCorrect: ok,
                            });
                            if (ok) {
                              const next = score + 1;
                              setScore(next);
                              recordGameScore('verdadero-falso', next);
                              setFeedback(`✓ Correcto. ${item.explanation}`);
                            } else {
                              setFeedback(`✗ Incorrecto. ${item.explanation}`);
                            }
                          }}
                          className={`p-3.5 rounded-xl border font-bold text-sm min-h-12 transition-colors disabled:cursor-default ${btnClass}`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs"
                      >
                        <span>{feedback}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setSelectedAnswer(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                        >
                          Siguiente →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 5. COMPLETÁ LA TEORÍA */}
            {activeGame === 'completa-teoria' && (() => {
              const item = COMPLETA_ITEMS[step % COMPLETA_ITEMS.length];
              const answered = selectedAnswer !== null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[var(--fg-muted)]">
                    Consigna {(step % COMPLETA_ITEMS.length) + 1} de {COMPLETA_ITEMS.length}
                  </p>
                  <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base font-bold">
                    {item.sentence}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {item.choices.map((c) => {
                      const isChosen = selectedAnswer === c;
                      const isCorrectOpt = c === item.answer;
                      const choiceClass = answered
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isChosen
                          ? 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                          : 'border-[var(--border-subtle)] opacity-60'
                        : 'border-[var(--border-subtle)] hover:border-[#7C3AED]';
                      return (
                        <button
                          key={c}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedAnswer(c);
                            const ok = c === item.answer;
                            if (ok) {
                              const next = score + 1;
                              setScore(next);
                              recordGameScore('completa-teoria', next);
                              setFeedback(`✓ Exacto: «${item.answer}» completa la formulación académica.`);
                            } else {
                              setFeedback(`✗ El término correcto es «${item.answer}».`);
                            }
                          }}
                          className={`p-3 rounded-xl border text-sm font-bold min-h-11 transition-colors disabled:cursor-default ${choiceClass}`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs"
                      >
                        <span>{feedback}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setSelectedAnswer(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                        >
                          Siguiente →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 6. ORDENÁ EL PROCESO */}
            {activeGame === 'ordena-proceso' && (() => {
              const seq = ORDER_SEQUENCES[seqIdx % ORDER_SEQUENCES.length];
              return (
                <div className="space-y-4">
                  <div>
                    <p className="font-bold text-sm">{seq.title}</p>
                    <p className="text-xs text-[var(--fg-muted)]">{seq.note}</p>
                  </div>
                  <div className="space-y-2">
                    {userOrder.map((label, idx) => (
                      <motion.div
                        key={label}
                        layout={!shouldReduceMotion}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold"
                      >
                        <span>
                          {idx + 1}. {label}
                        </span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            aria-label={`Subir paso ${idx + 1}`}
                            disabled={idx === 0 || solvedRound}
                            onClick={() => moveOrderItem(idx, -1)}
                            className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-9 min-h-9 flex items-center justify-center disabled:opacity-40"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Bajar paso ${idx + 1}`}
                            disabled={idx === userOrder.length - 1 || solvedRound}
                            onClick={() => moveOrderItem(idx, 1)}
                            className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-9 min-h-9 flex items-center justify-center disabled:opacity-40"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={solvedRound}
                      onClick={() => {
                        if (solvedRound) return;
                        const ok = userOrder.every((item, i) => item === seq.correctOrder[i]);
                        if (ok) {
                          const next = score + 1;
                          setScore(next);
                          setSolvedRound(true);
                          recordGameScore('ordena-proceso', next);
                          setFeedback('✓ ¡Secuencia perfecta! Pasá al siguiente proceso para seguir sumando.');
                        } else {
                          setFeedback('✗ Todavía hay pasos fuera de orden. Revisá el inicio y el final e intentá de nuevo.');
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-10 disabled:opacity-50"
                    >
                      {solvedRound ? 'Secuencia verificada ✓' : 'Verificar orden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (seqIdx + 1) % ORDER_SEQUENCES.length;
                        setSeqIdx(nextIdx);
                        setUserOrder([...ORDER_SEQUENCES[nextIdx].correctOrder].reverse());
                        setFeedback(null);
                        setSolvedRound(false);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
                    >
                      Cambiar proceso →
                    </button>
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.p
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="text-xs font-bold rounded-xl bg-[var(--bg-surface-muted)] p-3"
                      >
                        {feedback}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 7. MEMOTEST PSICOLÓGICO (2 rotating boards + 3D flip) */}
            {activeGame === 'memotest' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[var(--fg-secondary)]">
                    <strong>{currentMemoBoard.title}</strong> · Encontrá los 4 pares equivalentes ({memoMatched.length}/4):
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      clearMemoTimeout();
                      setMemoBoardIdx((i) => (i + 1) % MEMOTEST_BOARDS.length);
                      setFlipped([]);
                      setMemoMatched([]);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-bold min-h-9"
                  >
                    Cambiar tablero →
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {memoCards.map((c, idx) => {
                    const isMatched = memoMatched.includes(c.key);
                    const isUp = flipped.includes(idx) || isMatched;
                    return (
                      <div key={`${memoBoardIdx}-${idx}`} style={{ perspective: 1000 }}>
                        <motion.button
                          type="button"
                          onClick={() => handleMemoClick(idx)}
                          aria-label={isUp ? c.text : `Tarjeta oculta ${idx + 1}`}
                          aria-pressed={isUp}
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { rotateY: isUp ? 180 : 0 }
                          }
                          transition={{ duration: 0.35 }}
                          style={{ transformStyle: 'preserve-3d' }}
                          className={`relative w-full min-h-24 rounded-xl border text-xs font-bold transition-colors ${
                            isMatched
                              ? 'bg-emerald-100 text-emerald-950 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-100'
                              : isUp
                              ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                              : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] hover:border-[#7C3AED]'
                          }`}
                        >
                          <span
                            style={{
                              backfaceVisibility: 'hidden',
                              display: isUp && shouldReduceMotion ? 'none' : 'flex',
                            }}
                            className="absolute inset-0 items-center justify-center p-3 text-center"
                          >
                            Tarjeta ?
                          </span>
                          <span
                            style={{
                              backfaceVisibility: 'hidden',
                              transform: shouldReduceMotion ? undefined : 'rotateY(180deg)',
                              display: !isUp && shouldReduceMotion ? 'none' : 'flex',
                            }}
                            className="absolute inset-0 items-center justify-center p-3 text-center"
                          >
                            {c.text}
                          </span>
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {memoMatched.length === 4 && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-3.5 text-xs font-bold"
                    >
                      <span>✓ ¡Completaste {currentMemoBoard.title}!</span>
                      <button
                        type="button"
                        onClick={() => {
                          clearMemoTimeout();
                          setMemoBoardIdx((i) => (i + 1) % MEMOTEST_BOARDS.length);
                          setFlipped([]);
                          setMemoMatched([]);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white min-h-9"
                      >
                        Jugar siguiente tablero →
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* 8. DETECTIVE DE ERRORES (30 items) */}
            {activeGame === 'detective-errores' && (() => {
              const item = ERROR_DETECTION_ITEMS[step % ERROR_DETECTION_ITEMS.length];
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[var(--fg-muted)]">
                    Caso {(step % ERROR_DETECTION_ITEMS.length) + 1} de {ERROR_DETECTION_ITEMS.length} · {item.author} ({item.reference})
                  </p>
                  <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 space-y-1">
                    <p className="text-[11px] font-bold uppercase text-amber-800 dark:text-amber-300">
                      Frase con error deliberado:
                    </p>
                    <p className="text-sm font-bold">«{item.faultyStatement}»</p>
                  </div>
                  <button
                    type="button"
                    disabled={revealedError}
                    onClick={() => {
                      if (revealedError) return;
                      setRevealedError(true);
                      const next = score + 1;
                      setScore(next);
                      recordGameScore('detective-errores', next);
                      setFeedback(`Tipo de error: ${item.errorType}. Corrección: ${item.correctedStatement}`);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11 disabled:opacity-50"
                  >
                    {revealedError
                      ? 'Corrección revelada ✓'
                      : 'Identifiqué el error → Ver corrección académica'}
                  </button>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-4 text-xs space-y-2"
                      >
                        <p className="font-bold">{feedback}</p>
                        <p>{item.explanation}</p>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setRevealedError(false);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold min-h-9"
                        >
                          Siguiente frase →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 9. LA RESPUESTA PERFECTA (4 rotating prompts) */}
            {activeGame === 'respuesta-perfecta' && (() => {
              const currentPrompt = RESPUESTA_PROMPTS[rpIdx % RESPUESTA_PROMPTS.length];
              const correctIds = currentPrompt.pieces.filter((p) => p.ok).map((p) => p.id);
              return (
                <div className="space-y-4">
                  <p className="text-sm font-bold">{currentPrompt.prompt}</p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {currentPrompt.pieces.map((piece) => {
                      const picked = rpParts.includes(piece.id);
                      return (
                        <button
                          key={piece.id}
                          type="button"
                          disabled={solvedRound}
                          onClick={() =>
                            setRpParts((prev) =>
                              prev.includes(piece.id)
                                ? prev.filter((x) => x !== piece.id)
                                : [...prev, piece.id]
                            )
                          }
                          className={`p-3 rounded-xl border text-left text-xs font-medium min-h-12 transition-colors ${
                            picked ? 'bg-[#7C3AED] text-white border-[#7C3AED]' : 'surface-card'
                          }`}
                        >
                          {piece.text}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={solvedRound}
                      onClick={() => {
                        if (solvedRound) return;
                        const ok =
                          rpParts.length === correctIds.length &&
                          correctIds.every((id) => rpParts.includes(id));
                        if (ok) {
                          const next = score + 1;
                          setScore(next);
                          setSolvedRound(true);
                          recordGameScore('respuesta-perfecta', next);
                          setFeedback(currentPrompt.successMsg);
                        } else {
                          setFeedback(currentPrompt.errorMsg);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold min-h-11 disabled:opacity-50"
                    >
                      {solvedRound ? 'Respuesta aprobada ✓' : 'Evaluar respuesta construida'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRpIdx((i) => (i + 1) % RESPUESTA_PROMPTS.length);
                        setRpParts([]);
                        setFeedback(null);
                        setSolvedRound(false);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-11"
                    >
                      Siguiente consigna →
                    </button>
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.p
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="text-xs font-bold rounded-xl bg-[var(--bg-surface-muted)] p-3"
                      >
                        {feedback}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* 10. DESAFÍO RÁPIDO & 11. BATALLA FINAL */}
            {(activeGame === 'desafio-rapido' || activeGame === 'batalla-final') && (() => {
              const pool = activeGame === 'desafio-rapido' ? quickPool : batallaPool;
              const q = pool[step % pool.length];
              const answered = selectedAnswer !== null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[var(--fg-muted)]">
                    Pregunta {(step % pool.length) + 1} de {pool.length} · {q.author} ({q.reference})
                  </p>
                  <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base font-bold">
                    {q.prompt}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isChosen = selectedAnswer === idx;
                      const isCorrectOpt = idx === q.correctIndex;
                      const optClass = answered
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : isChosen
                          ? 'border-rose-500 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                          : 'border-[var(--border-subtle)] opacity-60'
                        : 'border-[var(--border-subtle)] hover:border-[#7C3AED]';
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedAnswer(idx);
                            const ok = idx === q.correctIndex;
                            recordPracticeResult({
                              questionId: q.id,
                              conceptId: q.conceptId,
                              moduleId: q.moduleId,
                              isCorrect: ok,
                              isApplicationOrIntegration:
                                q.skillLevel === 'aplicacion' || q.skillLevel === 'integracion',
                            });
                            if (ok) {
                              const next = score + 1;
                              setScore(next);
                              recordGameScore(activeGame, next);
                              setFeedback(`✓ Correcto. ${q.explanation}`);
                            } else {
                              setFeedback(
                                `✗ Respuesta correcta: «${q.options[q.correctIndex]}». ${q.explanation}`
                              );
                            }
                          }}
                          className={`w-full p-3.5 rounded-xl border text-left text-sm font-medium min-h-11 transition-colors disabled:cursor-default ${optClass}`}
                        >
                          <span className="font-extrabold mr-2">{String.fromCharCode(65 + idx)}.</span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        className="flex items-start justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs"
                      >
                        <span className="flex items-start gap-1.5">
                          {feedback.startsWith('✓') ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          {feedback}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setStep((s) => s + 1);
                            setFeedback(null);
                            setSelectedAnswer(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                        >
                          Siguiente →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
