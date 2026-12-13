'use client';

import React, { useState } from 'react';
import { FlaskConical, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { useProgress } from '@/features/progress/ProgressContext';

type LabId =
  | 'complejidad'
  | 'todo-partes'
  | 'programa-estrategia'
  | 'construi-conocimiento'
  | 'habitacion-china'
  | 'herramientas-signos'
  | 'zdp'
  | 'revolucion-cientifica';

const LABS: {
  id: LabId;
  title: string;
  author: string;
  represents: string;
  limits: string;
}[] = [
  {
    id: 'complejidad',
    title: '1. La máquina de la complejidad',
    author: 'Edgar Morin',
    represents: 'Interdependencia, acciones, interacciones y retroacciones en un sistema de estudio.',
    limits: 'Es un modelo simplificado de 5 nodos; la realidad humana incluye múltiples variables cualitativas y azar.',
  },
  {
    id: 'todo-partes',
    title: '2. El todo y las partes',
    author: 'Edgar Morin',
    represents: 'Cómo la organización produce cualidades emergentes (más que la suma) y constricciones (menos que la suma).',
    limits: 'Ilustración pedagógica de combinaciones; no pretende modelar procesos bioquímicos ni sociológicos completos.',
  },
  {
    id: 'programa-estrategia',
    title: '3. Programa versus estrategia',
    author: 'Edgar Morin',
    represents: 'Diferencia entre ejecutar una secuencia fija a priori y adaptar decisiones ante imprevistos.',
    limits: 'Simulación didáctica de recorrido; la incertidumbre real es más abierta que 3 eventos discretos.',
  },
  {
    id: 'construi-conocimiento',
    title: '4. Construí tu conocimiento',
    author: 'Juan Ignacio Pozo',
    represents: 'Decidir frente a información nueva si mantener esquema, asimilar (estática) o reestructurar (dinámica).',
    limits: 'Demostración conceptual; el cambio conceptual real ocurre gradualmente en el tiempo.',
  },
  {
    id: 'habitacion-china',
    title: '5. La habitación china',
    author: 'John Searle / Pozo',
    represents: 'El experimento mental filosófico que diferencia manipulación sintáctica de comprensión semántica.',
    limits: 'No es un experimento psicológico empírico ni enseña idioma chino: es una analogía filosófica.',
  },
  {
    id: 'herramientas-signos',
    title: '6. Herramientas y signos',
    author: 'María Elena Colombo / Vygotsky',
    represents: 'Clasificación funcional entre herramientas (orientación externa) y signos (orientación interna).',
    limits: 'Un mismo objeto físico puede cumplir distintas funciones según la actividad cultural concreta.',
  },
  {
    id: 'zdp',
    title: '7. Zona de desarrollo próximo',
    author: 'James V. Wertsch / Vygotsky',
    represents: 'Diferencia entre nivel real (solo) y nivel potencial (con pistas progresivas de mediación social).',
    limits: 'Demostración educativa: no es una prueba psicométrica ni un diagnóstico clínico.',
  },
  {
    id: 'revolucion-cientifica',
    title: '8. Revolución científica',
    author: 'Klimovsky / Thomas Kuhn',
    represents: 'Dinámica de ciencia normal, anomalías aisladas, acumulación de crisis y eventual cambio de paradigma.',
    limits: 'Simplificación histórica: las crisis científicas reales duran décadas y no toda anomalía genera crisis.',
  },
];

export default function LaboratorioPage() {
  const { store, markLabCompleted } = useProgress();
  const [activeLab, setActiveLab] = useState<LabId>('complejidad');

  // Lab 1: Complejidad (linked sliders with feedback)
  const [sleep, setSleep] = useState(7);
  const [technique, setTechnique] = useState(6);
  const [socialSupport, setSocialSupport] = useState(6);
  const anxiety = Math.max(1, Math.min(10, Math.round(12 - sleep * 0.7 - socialSupport * 0.4)));
  const recall = Math.max(
    1,
    Math.min(10, Math.round(sleep * 0.45 + technique * 0.6 - anxiety * 0.35 + 2))
  );

  // Lab 2: Todo y partes
  const [selectedParts, setSelectedParts] = useState<string[]>(['psicologia', 'pedagogia']);
  const togglePart = (id: string) =>
    setSelectedParts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  // Lab 3: Programa vs Estrategia
  const [mode3, setMode3] = useState<'programa' | 'estrategia'>('programa');
  const [disruption, setDisruption] = useState(false);

  // Lab 4: Construí tu conocimiento
  const [conflictStep, setConflictStep] = useState(0);
  const [conflictChoice, setConflictChoice] = useState<string | null>(null);

  // Lab 5: Habitación china
  const [chinaInput, setChinaInput] = useState<'龍' | '心' | '學'>('龍');
  const [chinaOutput, setChinaOutput] = useState<string | null>(null);

  // Lab 6: Herramientas y signos
  const [hsAnswers, setHsAnswers] = useState<Record<string, 'herramienta' | 'signo'>>({});

  // Lab 7: ZDP
  const [zdpHintLevel, setZdpHintLevel] = useState(0);
  const [zdpSolvedMode, setZdpSolvedMode] = useState<'solo' | 'asistido' | null>(null);

  // Lab 8: Revolución científica
  const [anomalies, setAnomalies] = useState(0);
  const [hasAlternative, setHasAlternative] = useState(false);
  const [converted, setConverted] = useState(false);

  const meta = LABS.find((l) => l.id === activeLab) ?? LABS[0];

  const kuhnPhase = converted
    ? 'Revolución científica consumada → Nueva Ciencia Normal'
    : anomalies === 0
    ? 'Ciencia Normal estable (paradigma invisible)'
    : anomalies < 3
    ? 'Ciencia Normal con anomalías aisladas (todavía NO hay crisis)'
    : 'Crisis científica (confianza quebrada, debates filosóficos abiertos)';

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          PsicoLab — Experimentá las teorías
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Laboratorio interactivo de Psicología y Epistemología
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Manipulá variables, reglas y ayudas progresivas para observar cómo operan los conceptos
          del programa. Son demostraciones educativas, no pruebas diagnósticas ni experimentos
          clínicos.
        </p>
      </div>

      {/* Lab Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {LABS.map((l) => {
          const done = store.completedLabs.includes(l.id);
          const active = activeLab === l.id;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveLab(l.id)}
              className={`p-3.5 rounded-2xl border text-left transition-colors space-y-1 ${
                active
                  ? 'bg-[#14213D] text-white border-[#14213D] dark:bg-[#7C3AED]'
                  : 'surface-card hover:border-[#7C3AED]'
              }`}
            >
              <div className="flex items-center justify-between">
                <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
                {done && <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />}
              </div>
              <p className="font-bold text-xs leading-snug">{l.title}</p>
              <p className={`text-[11px] ${active ? 'text-slate-200' : 'text-[var(--fg-muted)]'}`}>
                {l.author}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Simulation Stage */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold">{meta.title}</h2>
            <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              {meta.author}
            </p>
          </div>
          <button
            type="button"
            onClick={() => markLabCompleted(meta.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold min-h-10"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            {store.completedLabs.includes(meta.id)
              ? 'Experiencia completada'
              : 'Registrar práctica (+35 XP)'}
          </button>
        </div>

        {/* LAB 1: COMPLEJIDAD */}
        {activeLab === 'complejidad' && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--fg-secondary)]">
              Mové cualquier nodo y observá cómo la red entera cambia por interacciones y
              retroacciones (no hay una sola causa lineal aislada):
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <label className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-2 text-xs font-bold">
                <span>Horas de descanso ({sleep}/10)</span>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={sleep}
                  onChange={(e) => setSleep(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-2 text-xs font-bold">
                <span>Estrategia activa de estudio ({technique}/10)</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={technique}
                  onChange={(e) => setTechnique(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-2 text-xs font-bold">
                <span>Apoyo social y contexto ({socialSupport}/10)</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={socialSupport}
                  onChange={(e) => setSocialSupport(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-amber-300 dark:border-amber-800 p-4">
                <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                  Nodo emergente: Ansiedad ante el parcial
                </p>
                <p className="text-2xl font-extrabold mt-1">{anxiety} / 10</p>
                <p className="text-xs text-[var(--fg-muted)] mt-1">
                  Sube al bajar descanso y apoyo social, retroactuando sobre la memoria.
                </p>
              </div>
              <div className="rounded-xl border border-teal-300 dark:border-teal-800 p-4">
                <p className="text-xs font-bold text-teal-800 dark:text-teal-300">
                  Nodo emergente: Comprensión y recuperación
                </p>
                <p className="text-2xl font-extrabold mt-1">{recall} / 10</p>
                <p className="text-xs text-[var(--fg-muted)] mt-1">
                  Resultado sistémico de la interacción de todos los nodos (polo empírico).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* LAB 2: EL TODO Y LAS PARTES */}
        {activeLab === 'todo-partes' && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--fg-secondary)]">
              Activá y combiná elementos heterogéneos para formar una organización educativa
              interdisciplinaria y observá qué cualidades emergen y qué constricciones aparecen:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'psicologia', label: 'Psicología cognitiva' },
                { id: 'pedagogia', label: 'Didáctica universitaria' },
                { id: 'sociologia', label: 'Contexto cultural' },
                { id: 'epistemologia', label: 'Epistemología crítica' },
              ].map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => togglePart(part.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border min-h-10 ${
                    selectedParts.includes(part.id)
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'surface-card'
                  }`}
                >
                  {selectedParts.includes(part.id) ? '✓ ' : '+ '}
                  {part.label}
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-4 space-y-1">
                <p className="font-extrabold text-emerald-900 dark:text-emerald-200">
                  El todo es MÁS que la suma (Cualidades emergentes)
                </p>
                <p className="text-xs">
                  {selectedParts.length >= 3
                    ? 'Emerge una comprensión compleja y multidimensional del aprendizaje que ninguna disciplina aislada produce por sí sola.'
                    : selectedParts.length === 2
                    ? 'Comienzan a aparecer puentes interdisciplinarios iniciales entre ambos campos.'
                    : 'Con menos de dos elementos ensamblados todavía no hay organización compleja.'}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-4 space-y-1">
                <p className="font-extrabold text-amber-900 dark:text-amber-200">
                  El todo es MENOS que la suma (Constricciones e inhibiciones)
                </p>
                <p className="text-xs">
                  {selectedParts.length >= 2
                    ? 'Cada disciplina debe ceder la pretensión de explicarlo todo en solitario y ajustar su vocabulario a reglas comunes de diálogo.'
                    : 'Sin organización, el elemento aislado conserva libertad total pero carece de emergencias sistémicas.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* LAB 3: PROGRAMA VS ESTRATEGIA */}
        {activeLab === 'programa-estrategia' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode3('programa')}
                className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-10 ${
                  mode3 === 'programa' ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
                }`}
              >
                Modo Programa (secuencia fija a priori)
              </button>
              <button
                type="button"
                onClick={() => setMode3('estrategia')}
                className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-10 ${
                  mode3 === 'estrategia' ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
                }`}
              >
                Modo Estrategia (dinámica ante incertidumbre)
              </button>
              <button
                type="button"
                onClick={() => setDisruption((d) => !d)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white min-h-10"
              >
                {disruption ? 'Quitar imprevisto' : '⚡ Introducir imprevisto (se adelanta el parcial)'}
              </button>
            </div>
            <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm space-y-2">
              <p className="font-bold">
                Estado del recorrido:{' '}
                {!disruption
                  ? 'Condiciones estables — tanto el programa como la estrategia avanzan.'
                  : mode3 === 'programa'
                  ? 'Bloqueo: el programa decidido a priori sigue el cronograma viejo y te deja sin repasar el Módulo 8.'
                  : 'Adaptación exitosa: la estrategia incorpora el acontecimiento, prioriza tus conceptos débiles y activa un simulacro breve.'}
              </p>
              <p className="text-xs text-[var(--fg-muted)]">
                Morin no dice que el programa sea inútil en condiciones estables, sino que frente al
                azar y la incertidumbre solo la estrategia permite actuar eficazmente.
              </p>
            </div>
          </div>
        )}

        {/* LAB 4: CONSTRUÍ TU CONOCIMIENTO */}
        {activeLab === 'construi-conocimiento' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm space-y-2">
              <p className="text-xs font-bold uppercase text-[#7C3AED]">
                Esquema previo {conflictStep + 1} de 2
              </p>
              <p className="font-bold">
                {conflictStep === 0
                  ? 'Esquema previo: «El Procesamiento de Información es constructivista porque estudia la mente interna».'
                  : 'Esquema previo: «Aprender de memoria no tiene ninguna relación con comprender».'}
              </p>
              <p className="text-xs text-[var(--fg-secondary)]">
                <strong>Nueva información del texto de Pozo:</strong>{' '}
                {conflictStep === 0
                  ? 'El Procesamiento de Información opera sintácticamente sobre unidades discretas y conserva la metateoría asociacionista (mecanicismo).'
                  : 'El aprendizaje humano es un sistema jerárquico donde los procesos asociativos acumulativos sostienen la base de la reestructuración.'}
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              {[
                { id: 'ignorar', label: 'Mantener esquema intacto (ignorar contradicción)' },
                { id: 'estatica', label: 'Construcción estática (asimilar sin cambiar categoría)' },
                { id: 'dinamica', label: 'Construcción dinámica (reestructurar cualitativamente)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setConflictChoice(opt.id)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left min-h-12 ${
                    conflictChoice === opt.id
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'surface-card'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {conflictChoice && (
              <div className="rounded-xl border border-[var(--border-subtle)] p-3.5 text-xs space-y-2">
                <p>
                  {conflictChoice === 'dinamica'
                    ? '¡Exacto! Cuando la nueva información contradice la estructura de tu esquema previo, hace falta acomodación / reestructuración cualitativa.'
                    : 'Si mantenés intacto el esquema o solo asimilás superficialmente, persistirá el error conceptual en el parcial.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConflictStep((s) => (s + 1) % 2);
                    setConflictChoice(null);
                  }}
                  className="font-bold text-[#7C3AED] underline"
                >
                  Probar otro conflicto cognitivo →
                </button>
              </div>
            )}
          </div>
        )}

        {/* LAB 5: HABITACIÓN CHINA */}
        {activeLab === 'habitacion-china' && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--fg-secondary)]">
              Entra un símbolo por la ranura. Usá la tabla de reglas sintácticas (solo por forma) y
              devolvé el símbolo correspondiente:
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-2">
                <p className="font-bold">1. Input entrante:</p>
                <div className="flex gap-2">
                  {(['龍', '心', '學'] as const).map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => {
                        setChinaInput(sym);
                        setChinaOutput(null);
                      }}
                      className={`px-3 py-2 rounded-lg font-bold text-lg border min-h-11 ${
                        chinaInput === sym ? 'bg-[#14213D] text-white' : 'surface-card'
                      }`}
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-1">
                <p className="font-bold">2. Manual de reglas sintácticas:</p>
                <p>Si entra 龍 → devolver 水</p>
                <p>Si entra 心 → devolver 思</p>
                <p>Si entra 學 → devolver 知</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface-muted)] p-3.5 space-y-2">
                <p className="font-bold">3. Elegí tu Output:</p>
                <div className="flex gap-2">
                  {['水', '思', '知'].map((out) => (
                    <button
                      key={out}
                      type="button"
                      onClick={() => setChinaOutput(out)}
                      className="px-3 py-2 rounded-lg font-bold text-lg border surface-card hover:border-[#7C3AED] min-h-11"
                    >
                      {out}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {chinaOutput && (
              <div className="rounded-xl border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-4 text-xs space-y-1">
                <p className="font-bold">
                  {(chinaInput === '龍' && chinaOutput === '水') ||
                  (chinaInput === '心' && chinaOutput === '思') ||
                  (chinaInput === '學' && chinaOutput === '知')
                    ? '✓ Regla sintáctica ejecutada correctamente: afuera creerían que sabés chino.'
                    : 'Regla sintáctica incorrecta según el manual: revisá la correspondencia de forma.'}
                </p>
                <p>
                  <strong>Reflexión de Searle y Pozo:</strong> incluso cuando acertás el 100% de las
                  reglas formales (sintaxis), seguís sin comprender el significado real (semántica).
                </p>
              </div>
            )}
          </div>
        )}

        {/* LAB 6: HERRAMIENTAS Y SIGNOS */}
        {activeLab === 'herramientas-signos' && (
          <div className="space-y-3">
            <p className="text-sm text-[var(--fg-secondary)]">
              Clasificá cada mediador cultural según su orientación principal (externa = herramienta;
              interna = signo):
            </p>
            {[
              { id: 'martillo', label: 'Un martillo para clavar una madera', correct: 'herramienta' },
              { id: 'nudo', label: 'Un recordatorio escrito en tu agenda para no olvidar un concepto', correct: 'signo' },
              { id: 'pala', label: 'Una pala para cavar tierra', correct: 'herramienta' },
              { id: 'lenguaje', label: 'Hablarse en voz baja para planificar un ejercicio', correct: 'signo' },
            ].map((item) => {
              const ans = hsAnswers[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <span className="font-bold">{item.label}</span>
                  <div className="flex items-center gap-2">
                    {(['herramienta', 'signo'] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setHsAnswers((prev) => ({ ...prev, [item.id]: choice }))}
                        className={`px-3 py-1.5 rounded-lg border font-bold min-h-9 ${
                          ans === choice
                            ? ans === item.correct
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-amber-600 text-white border-amber-600'
                            : 'surface-card'
                        }`}
                      >
                        {choice === 'herramienta' ? 'Herramienta' : 'Signo'}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* LAB 7: ZDP */}
        {activeLab === 'zdp' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 text-sm space-y-2">
              <p className="font-bold">
                Desafío integrador: ¿Por qué Pozo ubica a Vygotsky en el Organicismo y al
                Procesamiento de Información en el Mecanicismo?
              </p>
              {zdpHintLevel >= 1 && (
                <p className="text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                  <strong>Pista 1 (mediación inicial):</strong> Recordá las filas «Enfoque» y
                  «Naturaleza del cambio» de la tabla de la pág. 5.
                </p>
              )}
              {zdpHintLevel >= 2 && (
                <p className="text-xs text-[#0D9488] dark:text-[#2DD4BF]">
                  <strong>Pista 2 (andamiaje intermedio):</strong> El Procesamiento de Información
                  usa sintaxis y descomposición en partes (elementismo/cuantitativo), mientras
                  Vygotsky explica saltos cualitativos mediados por signos.
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setZdpHintLevel((h) => Math.min(2, h + 1))}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
              >
                Pedir pista progresiva ({zdpHintLevel}/2)
              </button>
              <button
                type="button"
                onClick={() => setZdpSolvedMode(zdpHintLevel === 0 ? 'solo' : 'asistido')}
                className="px-3.5 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-10"
              >
                Ya puedo responderlo
              </button>
              <button
                type="button"
                onClick={() => {
                  setZdpHintLevel(0);
                  setZdpSolvedMode(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reiniciar
              </button>
            </div>
            {zdpSolvedMode && (
              <p className="text-xs font-semibold p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                {zdpSolvedMode === 'solo'
                  ? 'Resolución independiente: esta tarea ya forma parte de tu Nivel de Desarrollo Real.'
                  : 'Resolución con asistencia progresiva: esta tarea se encontraba exactamente en tu Zona de Desarrollo Próximo (Nivel Potencial activado por mediación).'}
              </p>
            )}
          </div>
        )}

        {/* LAB 8: REVOLUCIÓN CIENTÍFICA */}
        {activeLab === 'revolucion-cientifica' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[var(--bg-surface-muted)] p-4 space-y-2">
              <p className="text-xs font-bold uppercase text-pink-600 dark:text-pink-400">
                Estado de la comunidad científica
              </p>
              <p className="text-base font-extrabold">{kuhnPhase}</p>
              <p className="text-xs text-[var(--fg-secondary)]">
                Anomalías persistentes acumuladas: <strong>{anomalies}</strong> · Paradigma
                alternativo disponible: <strong>{hasAlternative ? 'Sí' : 'No'}</strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={converted}
                onClick={() => setAnomalies((a) => a + 1)}
                className="px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold disabled:opacity-40 min-h-10"
              >
                + Registrar anomalía persistente
              </button>
              <button
                type="button"
                disabled={anomalies < 3 || converted}
                onClick={() => setHasAlternative(true)}
                className="px-3.5 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-bold disabled:opacity-40 min-h-10"
              >
                Proponer paradigma rival (requiere crisis)
              </button>
              <button
                type="button"
                disabled={!hasAlternative || converted}
                onClick={() => setConverted(true)}
                className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 min-h-10"
              >
                Conversión comunitaria (Revolución científica)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnomalies(0);
                  setHasAlternative(false);
                  setConverted(false);
                }}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-bold min-h-10"
              >
                Reiniciar ciclo
              </button>
            </div>
          </div>
        )}

        {/* Scope & Limits Disclaimer */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/50 p-3.5 text-xs space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            <Info className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
            Qué representa y límites de la analogía
          </p>
          <p>
            <strong>Representa:</strong> {meta.represents}
          </p>
          <p className="text-[var(--fg-muted)]">
            <strong>Límites:</strong> {meta.limits}
          </p>
        </div>
      </section>
    </div>
  );
}
