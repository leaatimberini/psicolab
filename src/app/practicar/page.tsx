'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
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
  { id: 'conecta-conceptos', title: '3. Conectá los conceptos', desc: 'Emparejá conceptos y autores mediante toque o teclado.' },
  { id: 'verdadero-falso', title: '4. Verdadero o falso', desc: '100 afirmaciones verificadas con explicación inmediata.' },
  { id: 'completa-teoria', title: '5. Completá la teoría', desc: 'Elegí el término académico exacto faltante.' },
  { id: 'ordena-proceso', title: '6. Ordená el proceso', desc: 'Secuenciá doble formación, regulación y cambio científico.' },
  { id: 'memotest', title: '7. Memotest psicológico', desc: 'Encontrá pares de concepto y autor/definición.' },
  { id: 'detective-errores', title: '8. Detective de errores', desc: '30 frases con errores deliberados para detectar y corregir.' },
  { id: 'respuesta-perfecta', title: '9. La respuesta perfecta', desc: 'Armá una respuesta de parcial con conceptos y conectores.' },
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

const CONECTA_PAIRS = [
  { id: 'p1', left: 'Principio Hologramático', right: 'El todo está en la parte (Morin)' },
  { id: 'p2', left: 'Habitación China', right: 'Sintaxis sin semántica (Searle / Pozo)' },
  { id: 'p3', left: 'Gesto de señalar', right: 'Doble formación e interiorización (Colombo)' },
  { id: 'p4', left: 'Zona de Desarrollo Próximo', right: 'Distancia entre nivel real y potencial (Wertsch)' },
  { id: 'p5', left: 'Kuhn Fuerte', right: 'Inconmensurabilidad absoluta (Klimovsky)' },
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

const MEMOTEST_PAIRS = [
  { key: 'a', text: 'Tabula rasa' },
  { key: 'a', text: 'Aristóteles (Empirismo)' },
  { key: 'b', text: 'Mapa de Borges' },
  { key: 'b', text: 'Modelos interpretativos (Pozo)' },
  { key: 'c', text: 'Invisibilidad del paradigma' },
  { key: 'c', text: 'Par de anteojos (Kuhn)' },
  { key: 'd', text: 'FPS Avanzadas' },
  { key: 'd', text: 'Lectoescritura escolar (Wertsch)' },
];

export default function PracticarPage() {
  const { store, recordPracticeResult, recordGameScore } = useProgress();
  const [activeGame, setActiveGame] = useState<GameId>('quien-lo-dijo');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Conecta state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);

  // Order state
  const [seqIdx, setSeqIdx] = useState(0);
  const [userOrder, setUserOrder] = useState<string[]>(() =>
    [...ORDER_SEQUENCES[0].correctOrder].reverse()
  );

  // Memotest state
  const memoCards = useMemo(() => deterministicShuffle(MEMOTEST_PAIRS, 42), []);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [memoMatched, setMemoMatched] = useState<string[]>([]);

  // Respuesta perfecta state
  const [rpParts, setRpParts] = useState<string[]>([]);

  // Adaptive quick quiz & Batalla final
  const quickPool = useMemo(() => {
    const weakIds = new Set(
      Object.values(store.conceptProgress)
        .filter((p) => p.mastery === 'necesita_refuerzo' || p.incorrect > 0)
        .map((p) => p.conceptId)
    );
    const prioritized = [
      ...ALL_MCQ_QUESTIONS.filter((q) => weakIds.has(q.conceptId)),
      ...deterministicShuffle(ALL_MCQ_QUESTIONS, 77),
    ];
    return prioritized.slice(0, 8);
  }, [store.conceptProgress]);

  const batallaPool = useMemo(
    () => deterministicShuffle(ALL_MCQ_QUESTIONS, 2026).slice(0, 12),
    []
  );

  const switchGame = (g: GameId) => {
    setActiveGame(g);
    setStep(0);
    setScore(0);
    setFeedback(null);
    setSelectedLeft(null);
    setMatchedPairs([]);
    setFlipped([]);
    setMemoMatched([]);
    setRpParts([]);
    setSeqIdx(0);
    setUserOrder([...ORDER_SEQUENCES[0].correctOrder].reverse());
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
        setScore((s) => s + 1);
        if (nextMatched.length === 4) {
          recordGameScore('memotest', 4);
        }
      } else {
        setTimeout(() => setFlipped([]), 850);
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

        {/* 1. ¿QUIÉN LO DIJO? */}
        {activeGame === 'quien-lo-dijo' && (() => {
          const item = QUIEN_ITEMS[step % QUIEN_ITEMS.length];
          return (
            <div className="space-y-4">
              <p className="text-xs font-bold text-[var(--fg-muted)]">
                Pregunta {(step % QUIEN_ITEMS.length) + 1} de {QUIEN_ITEMS.length}
              </p>
              <blockquote className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-base font-bold">
                {item.quote}
              </blockquote>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {item.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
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
                    className="p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] text-left text-sm font-semibold min-h-11"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs font-semibold">
                  <span>{feedback}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep((s) => s + 1);
                      setFeedback(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white shrink-0 min-h-9"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {/* 2. DUELO DE TEORÍAS */}
        {activeGame === 'duelo-teorias' && (() => {
          const item = DUELO_ITEMS[step % DUELO_ITEMS.length];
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
                ].map((side) => (
                  <button
                    key={side.code}
                    type="button"
                    onClick={() => {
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
                    className="p-4 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] font-bold text-sm min-h-12"
                  >
                    {side.label}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs font-semibold">
                  <span>{feedback}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep((s) => s + 1);
                      setFeedback(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white shrink-0 min-h-9"
                  >
                    Siguiente duelo →
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {/* 3. CONECTÁ LOS CONCEPTOS (tap/keyboard accessible) */}
        {activeGame === 'conecta-conceptos' && (
          <div className="space-y-4">
            <p className="text-xs text-[var(--fg-secondary)]">
              Tocá o seleccioná con teclado un concepto de la izquierda y luego su definición/autor
              a la derecha:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                {CONECTA_PAIRS.map((p) => {
                  const done = matchedPairs.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={done}
                      onClick={() => setSelectedLeft(p.id)}
                      className={`w-full p-3 rounded-xl border text-left text-xs font-bold min-h-11 ${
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
                {deterministicShuffle(CONECTA_PAIRS, 19).map((p) => {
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
                          setScore(next.length);
                          setFeedback('✓ ¡Conexión correcta!');
                          if (next.length === CONECTA_PAIRS.length) {
                            recordGameScore('conecta-conceptos', next.length);
                          }
                        } else {
                          setFeedback('✗ Todavía no coincide: probá otra relación.');
                          setSelectedLeft(null);
                        }
                      }}
                      className={`w-full p-3 rounded-xl border text-left text-xs font-semibold min-h-11 ${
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
            {feedback && <p className="text-xs font-bold">{feedback}</p>}
          </div>
        )}

        {/* 4. VERDADERO O FALSO (100 questions) */}
        {activeGame === 'verdadero-falso' && (() => {
          const item = TRUE_FALSE_QUESTIONS[step % TRUE_FALSE_QUESTIONS.length];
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
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => {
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
                    className="p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] font-bold text-sm min-h-12"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs">
                  <span>{feedback}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep((s) => s + 1);
                      setFeedback(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {/* 5. COMPLETÁ LA TEORÍA */}
        {activeGame === 'completa-teoria' && (() => {
          const item = COMPLETA_ITEMS[step % COMPLETA_ITEMS.length];
          return (
            <div className="space-y-4">
              <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base font-bold">
                {item.sentence}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {item.choices.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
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
                    className="p-3 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] text-sm font-bold min-h-11"
                  >
                    {c}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs">
                  <span>{feedback}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep((s) => s + 1);
                      setFeedback(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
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
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold"
                  >
                    <span>
                      {idx + 1}. {label}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        aria-label={`Subir paso ${idx + 1}`}
                        onClick={() => moveOrderItem(idx, -1)}
                        className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-9 min-h-9 flex items-center justify-center"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Bajar paso ${idx + 1}`}
                        onClick={() => moveOrderItem(idx, 1)}
                        className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-9 min-h-9 flex items-center justify-center"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const ok = userOrder.every((item, i) => item === seq.correctOrder[i]);
                    if (ok) {
                      const next = score + 1;
                      setScore(next);
                      recordGameScore('ordena-proceso', next);
                      setFeedback('✓ ¡Secuencia perfecta!');
                    } else {
                      setFeedback('✗ Todavía hay pasos fuera de orden. Revisá el inicio y el final.');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-10"
                >
                  Verificar orden
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (seqIdx + 1) % ORDER_SEQUENCES.length;
                    setSeqIdx(nextIdx);
                    setUserOrder([...ORDER_SEQUENCES[nextIdx].correctOrder].reverse());
                    setFeedback(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
                >
                  Cambiar proceso →
                </button>
              </div>
              {feedback && <p className="text-xs font-bold">{feedback}</p>}
            </div>
          );
        })()}

        {/* 7. MEMOTEST PSICOLÓGICO */}
        {activeGame === 'memotest' && (
          <div className="space-y-4">
            <p className="text-xs text-[var(--fg-secondary)]">
              Encontrá los 4 pares equivalentes de concepto y autor/definición ({memoMatched.length}/4):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {memoCards.map((c, idx) => {
                const isUp = flipped.includes(idx) || memoMatched.includes(c.key);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleMemoClick(idx)}
                    className={`p-3 rounded-xl border min-h-20 text-xs font-bold transition-colors ${
                      memoMatched.includes(c.key)
                        ? 'bg-emerald-100 text-emerald-950 border-emerald-400 dark:bg-emerald-950 dark:text-emerald-100'
                        : isUp
                        ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                        : 'bg-[var(--bg-surface-muted)] hover:border-[#7C3AED]'
                    }`}
                  >
                    {isUp ? c.text : 'Tarjeta ?'}
                  </button>
                );
              })}
            </div>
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
                onClick={() => {
                  const next = score + 1;
                  setScore(next);
                  recordGameScore('detective-errores', next);
                  setFeedback(`Tipo de error: ${item.errorType}. Corrección: ${item.correctedStatement}`);
                }}
                className="px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11"
              >
                Identifiqué el error → Ver corrección académica
              </button>
              {feedback && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-4 text-xs space-y-2">
                  <p className="font-bold">{feedback}</p>
                  <p>{item.explanation}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep((s) => s + 1);
                      setFeedback(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold min-h-9"
                  >
                    Siguiente frase →
                  </button>
                </div>
              )}
            </div>
          );
        })()}

        {/* 9. LA RESPUESTA PERFECTA */}
        {activeGame === 'respuesta-perfecta' && (
          <div className="space-y-4">
            <p className="text-sm font-bold">
              Consigna: «Explique por qué Pozo llama asociacionismo computacional al Procesamiento
              de Información». Elegí los 3 bloques correctos para armar la respuesta:
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {[
                { id: 'c1', ok: true, text: 'Aunque reemplaza E-R por Input-Output e intercala cajitas mediacionales, mantiene la metateoría asociacionista.' },
                { id: 'w1', ok: false, text: 'Rompe totalmente con el conductismo y se ubica en la tradición organicista junto a Vygotsky.' },
                { id: 'c2', ok: true, text: 'Además, cae en la paradoja del significado porque sus procesos son puramente sintácticos (Habitación China de Searle).' },
                { id: 'c3', ok: true, text: 'Por ejemplo, manipular símbolos con un manual formal produce salidas correctas sin comprensión semántica real.' },
              ].map((piece) => {
                const picked = rpParts.includes(piece.id);
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() =>
                      setRpParts((prev) =>
                        prev.includes(piece.id)
                          ? prev.filter((x) => x !== piece.id)
                          : [...prev, piece.id]
                      )
                    }
                    className={`p-3 rounded-xl border text-left text-xs font-medium min-h-12 ${
                      picked ? 'bg-[#7C3AED] text-white border-[#7C3AED]' : 'surface-card'
                    }`}
                  >
                    {piece.text}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                const ok =
                  rpParts.length === 3 &&
                  rpParts.includes('c1') &&
                  rpParts.includes('c2') &&
                  rpParts.includes('c3');
                if (ok) {
                  setScore(1);
                  recordGameScore('respuesta-perfecta', 1);
                  setFeedback('✓ ¡Respuesta de parcial impecable! Integra tesis, paradoja y ejemplo sin caer en la trampa del organicismo.');
                } else {
                  setFeedback('✗ Revisá tu selección: evitá ubicar al Procesamiento de Información en el organicismo e incluí los tres bloques coherentes.');
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold min-h-11"
            >
              Evaluar respuesta construida
            </button>
            {feedback && <p className="text-xs font-bold">{feedback}</p>}
          </div>
        )}

        {/* 10. DESAFÍO RÁPIDO & 11. BATALLA FINAL */}
        {(activeGame === 'desafio-rapido' || activeGame === 'batalla-final') && (() => {
          const pool = activeGame === 'desafio-rapido' ? quickPool : batallaPool;
          const q = pool[step % pool.length];
          return (
            <div className="space-y-4">
              <p className="text-xs font-bold text-[var(--fg-muted)]">
                Pregunta {(step % pool.length) + 1} de {pool.length} · {q.author} ({q.reference})
              </p>
              <p className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm sm:text-base font-bold">
                {q.prompt}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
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
                    className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-[#7C3AED] text-left text-sm font-medium min-h-11"
                  >
                    <span className="font-extrabold mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className="flex items-start justify-between gap-3 rounded-xl bg-[var(--bg-surface-muted)] p-3.5 text-xs">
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
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-bold shrink-0 min-h-9"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </div>
          );
        })()}
      </section>
    </div>
  );
}
