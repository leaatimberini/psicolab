'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const prefersReduced = useReducedMotion();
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

        {/* Active Lab Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="space-y-4"
          >
        {/* LAB 1: COMPLEJIDAD */}
        {activeLab === 'complejidad' && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--fg-secondary)]">
              Mové cualquier nodo y observá cómo la red entera cambia por interacciones y
              retroacciones (no hay una sola causa lineal aislada):
            </p>
            {/* Reactive Causal Web Diagram */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 200" className="w-full h-auto block" role="img" aria-label="Red causal interactiva de retroacciones">
                <defs>
                  <linearGradient id="lab1-link" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#2DD4BF" />
                  </linearGradient>
                </defs>
                {/* Bidirectional feedback links */}
                <motion.line
                  x1="100" y1="50" x2="300" y2="100"
                  stroke="#F59E0B"
                  strokeWidth={Math.max(1.5, (11 - sleep) * 0.45)}
                  strokeDasharray="6 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, -20] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                />
                <motion.line
                  x1="100" y1="150" x2="300" y2="100"
                  stroke="#F59E0B"
                  strokeWidth={Math.max(1.5, (11 - socialSupport) * 0.4)}
                  strokeDasharray="6 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, 20] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
                <motion.line
                  x1="300" y1="100" x2="500" y2="100"
                  stroke={anxiety >= 7 ? '#F87171' : '#2DD4BF'}
                  strokeWidth={Math.max(2, anxiety * 0.45)}
                  strokeDasharray="5 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, -18] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                />
                <line x1="100" y1="50" x2="500" y2="100" stroke="url(#lab1-link)" strokeOpacity={0.35 + sleep * 0.05} strokeWidth={1.5 + sleep * 0.25} />
                <line x1="300" y1="36" x2="500" y2="100" stroke="#A78BFA" strokeOpacity={0.4 + technique * 0.05} strokeWidth={1.5 + technique * 0.3} />
                <line x1="100" y1="150" x2="500" y2="100" stroke="#2DD4BF" strokeOpacity={0.35 + socialSupport * 0.05} strokeWidth={1.5 + socialSupport * 0.2} />

                {/* Nodes */}
                {[
                  { cx: 100, cy: 50, r: 22 + sleep * 1.1, label: `Sueño ${sleep}`, color: '#38BDF8' },
                  { cx: 300, cy: 36, r: 20 + technique * 1.1, label: `Técnica ${technique}`, color: '#A78BFA' },
                  { cx: 100, cy: 150, r: 20 + socialSupport * 1.1, label: `Apoyo ${socialSupport}`, color: '#2DD4BF' },
                  { cx: 300, cy: 100, r: 22 + anxiety * 1.2, label: `Ansiedad ${anxiety}`, color: '#F59E0B' },
                  { cx: 500, cy: 100, r: 24 + recall * 1.3, label: `Logro ${recall}`, color: '#10B981' },
                ].map((n) => (
                  <g key={n.label}>
                    <motion.circle
                      cx={n.cx}
                      cy={n.cy}
                      animate={{ r: n.r }}
                      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                      fill="#1E293B"
                      stroke={n.color}
                      strokeWidth="2.5"
                    />
                    <text x={n.cx} y={n.cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#F8FAFC">
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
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
            {/* Emergent Aura & Inward Constraints SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 185" className="w-full h-auto block" role="img" aria-label="Diagrama del todo y las partes: cualidades emergentes y constricciones">
                {/* Emergent aura */}
                <motion.circle
                  cx="300"
                  cy="92"
                  fill="#2DD4BF"
                  fillOpacity={selectedParts.length >= 2 ? 0.16 : 0.04}
                  stroke="#2DD4BF"
                  strokeDasharray="6 4"
                  strokeOpacity={selectedParts.length >= 2 ? 0.8 : 0.25}
                  strokeWidth="2"
                  animate={{ r: 34 + selectedParts.length * 12 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                />
                <circle cx="300" cy="92" r="32" fill="#1E293B" stroke="#A78BFA" strokeWidth="2.5" />
                <text x="300" y="89" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#F8FAFC">
                  SISTEMA
                </text>
                <text x="300" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2DD4BF">
                  {selectedParts.length >= 3 ? 'Emergencia alta' : selectedParts.length === 2 ? 'Emergencia inicial' : 'Sin todo'}
                </text>

                {[
                  { id: 'psicologia', label: 'Psicología', x: 95, y: 46, color: '#38BDF8' },
                  { id: 'pedagogia', label: 'Didáctica', x: 505, y: 46, color: '#A78BFA' },
                  { id: 'sociologia', label: 'Cultura', x: 95, y: 140, color: '#F59E0B' },
                  { id: 'epistemologia', label: 'Epistemología', x: 505, y: 140, color: '#34D399' },
                ].map((pt) => {
                  const active = selectedParts.includes(pt.id);
                  return (
                    <g key={pt.id}>
                      {active && (
                        <motion.line
                          x1={pt.x}
                          y1={pt.y}
                          x2="300"
                          y2="92"
                          stroke={pt.color}
                          strokeWidth="2.2"
                          strokeDasharray="5 4"
                          animate={prefersReduced ? undefined : { strokeDashoffset: [0, -18] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                      <rect
                        x={pt.x - 56}
                        y={pt.y - 18}
                        width="112"
                        height="36"
                        rx="10"
                        fill={active ? '#1E293B' : '#0F172A'}
                        stroke={active ? pt.color : '#334155'}
                        strokeWidth={active ? 2.5 : 1.5}
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={active ? '#F8FAFC' : '#64748B'}
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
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
            {/* Rigid Straight Track vs Adaptive Detour SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 160" className="w-full h-auto block" role="img" aria-label="Comparación visual entre ruta rígida de programa y desvío adaptativo de estrategia">
                {/* Start & Goal */}
                <circle cx="65" cy="85" r="22" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
                <text x="65" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F8FAFC">Inicio</text>
                <circle cx="535" cy="85" r="24" fill="#064E3B" stroke="#2DD4BF" strokeWidth="2.5" />
                <text x="535" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#CCFBF1">Parcial</text>

                {/* Straight line (Programa) */}
                <line
                  x1="87"
                  y1="85"
                  x2={disruption && mode3 === 'programa' ? 285 : 511}
                  y2="85"
                  stroke={mode3 === 'programa' ? '#F59E0B' : '#475569'}
                  strokeWidth={mode3 === 'programa' ? 4 : 2}
                  strokeDasharray={mode3 === 'programa' ? undefined : '4 4'}
                />

                {/* Adaptive detour curve (Estrategia) */}
                <motion.path
                  d="M 87 85 Q 300 18 511 85"
                  fill="none"
                  stroke={mode3 === 'estrategia' ? '#2DD4BF' : '#334155'}
                  strokeWidth={mode3 === 'estrategia' ? 4 : 2}
                  initial={prefersReduced ? false : { pathLength: 0.25 }}
                  animate={{ pathLength: mode3 === 'estrategia' ? 1 : 0.4 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />

                {/* Disruption obstacle */}
                {disruption && (
                  <motion.g
                    initial={prefersReduced ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ transformOrigin: '300px 85px' }}
                  >
                    <polygon points="300,58 326,108 274,108" fill="#EF4444" stroke="#FCA5A5" strokeWidth="2" />
                    <text x="300" y="99" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFF">⚡</text>
                    <text x="300" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FCA5A5">
                      Imprevisto en ruta fija
                    </text>
                  </motion.g>
                )}

                {/* Animated marker dot */}
                <motion.circle
                  r="7"
                  fill={mode3 === 'programa' && disruption ? '#EF4444' : '#FDE68A'}
                  animate={
                    mode3 === 'programa'
                      ? { cx: disruption ? 268 : 495, cy: 85 }
                      : { cx: disruption ? [87, 300, 505] : 505, cy: disruption ? [85, 52, 85] : 85 }
                  }
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
              </svg>
            </div>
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
            {/* Schema Reorganization Nodes SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 165" className="w-full h-auto block" role="img" aria-label="Reorganización dinámica de esquemas cognitivos">
                {/* Base schema link */}
                <line
                  x1="150"
                  y1="82"
                  x2="300"
                  y2="82"
                  stroke={conflictChoice === 'dinamica' ? '#2DD4BF' : '#64748B'}
                  strokeWidth="3"
                />
                {/* Dynamic vs Static link to new concept */}
                <motion.line
                  x1="300"
                  y1="82"
                  x2="455"
                  y2="82"
                  stroke={
                    conflictChoice === 'dinamica'
                      ? '#10B981'
                      : conflictChoice === 'estatica'
                      ? '#F59E0B'
                      : '#475569'
                  }
                  strokeWidth={conflictChoice === 'dinamica' ? 4 : 2}
                  strokeDasharray={conflictChoice === 'dinamica' ? undefined : '5 5'}
                  animate={{ opacity: conflictChoice === 'ignorar' ? 0.25 : 1 }}
                />
                {conflictChoice === 'dinamica' && (
                  <motion.path
                    d="M 150 60 Q 300 18 455 60"
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth="2.5"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                )}

                <rect x="65" y="56" width="130" height="52" rx="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
                <text x="130" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F8FAFC">Esquema previo</text>

                <rect
                  x="245"
                  y="56"
                  width="110"
                  height="52"
                  rx="12"
                  fill={conflictChoice === 'dinamica' ? '#064E3B' : '#1E293B'}
                  stroke={conflictChoice === 'dinamica' ? '#2DD4BF' : '#F59E0B'}
                  strokeWidth="2"
                />
                <text x="300" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F8FAFC">
                  {conflictChoice === 'dinamica' ? 'Reestructurado' : conflictChoice === 'estatica' ? 'Asimilado' : 'Conflicto'}
                </text>

                <motion.g
                  animate={{
                    x: conflictChoice === 'ignorar' ? 18 : 0,
                    opacity: conflictChoice === 'ignorar' ? 0.45 : 1,
                  }}
                >
                  <rect x="405" y="56" width="130" height="52" rx="12" fill="#1E293B" stroke="#A78BFA" strokeWidth="2" />
                  <text x="470" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F8FAFC">Nuevo saber</text>
                </motion.g>
              </svg>
            </div>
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
            {/* Animated Chinese Room Input -> Manual -> Output SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 155" className="w-full h-auto block" role="img" aria-label="Flujo sintáctico en la Habitación China de Searle">
                <rect x="175" y="16" width="250" height="124" rx="14" fill="#1E293B" stroke="#2DD4BF" strokeWidth="2" />
                <text x="300" y="38" textAnchor="middle" fontSize="10" fontWeight="800" fill="#2DD4BF">HABITACIÓN CERRADA (SOLO SINTAXIS)</text>
                <rect x="220" y="50" width="160" height="50" rx="8" fill="#FEF3C7" />
                <text x="300" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">Regla formal</text>
                <text x="300" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14213D">
                  {chinaInput} → {chinaInput === '龍' ? '水' : chinaInput === '心' ? '思' : '知'}
                </text>
                <text x="300" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FCA5A5">
                  ⊘ Sin acceso al significado (semántica)
                </text>

                {/* Input slot & animated flow */}
                <rect x="35" y="54" width="84" height="44" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <text x="77" y="72" textAnchor="middle" fontSize="9" fill="#94A3B8">INPUT</text>
                <text x="77" y="90" textAnchor="middle" fontSize="16" fontWeight="800" fill="#38BDF8">{chinaInput}</text>
                <motion.line
                  x1="119" y1="76" x2="175" y2="76"
                  stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, -18] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                />

                {/* Output slot & animated flow */}
                <motion.line
                  x1="425" y1="76" x2="481" y2="76"
                  stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="5 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, -18] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                />
                <rect x="481" y="54" width="84" height="44" rx="10" fill="#0F172A" stroke={chinaOutput ? '#2DD4BF' : '#475569'} strokeWidth="2" />
                <text x="523" y="72" textAnchor="middle" fontSize="9" fill="#94A3B8">OUTPUT</text>
                <text x="523" y="90" textAnchor="middle" fontSize="16" fontWeight="800" fill="#2DD4BF">
                  {chinaOutput ?? '?'}
                </text>
              </svg>
            </div>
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
            {/* Outward Tool vs Inward Sign Vectors SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 145" className="w-full h-auto block" role="img" aria-label="Orientación externa de la herramienta frente a orientación interna del signo">
                <circle cx="300" cy="72" r="34" fill="#1E293B" stroke="#A78BFA" strokeWidth="2.5" />
                <text x="300" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#F8FAFC">Sujeto</text>

                {/* Outward Tool Vector (Left) */}
                <motion.line
                  x1="264" y1="72" x2="128" y2="72"
                  stroke="#F59E0B"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, 20] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                />
                <polygon points="122,72 134,65 134,79" fill="#F59E0B" />
                <rect x="28" y="42" width="90" height="60" rx="12" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                <text x="73" y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FDE68A">Herramienta</text>
                <text x="73" y="84" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">
                  Hacia afuera ({Object.values(hsAnswers).filter((v) => v === 'herramienta').length}/2)
                </text>

                {/* Inward Sign Vector (Right -> Subject) */}
                <motion.line
                  x1="472" y1="72" x2="342" y2="72"
                  stroke="#2DD4BF"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                  animate={prefersReduced ? undefined : { strokeDashoffset: [0, 20] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                />
                <polygon points="336,72 348,65 348,79" fill="#2DD4BF" />
                <rect x="476" y="42" width="96" height="60" rx="12" fill="#1E293B" stroke="#2DD4BF" strokeWidth="2" />
                <text x="524" y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#2DD4BF">Signo</text>
                <text x="524" y="84" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">
                  Hacia adentro ({Object.values(hsAnswers).filter((v) => v === 'signo').length}/2)
                </text>
              </svg>
            </div>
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
            {/* Expanding Real -> Potencial ZDP Bridge SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 155" className="w-full h-auto block" role="img" aria-label="Puente expansivo de la Zona de Desarrollo Próximo">
                <rect x="34" y="92" width="136" height="42" rx="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
                <text x="102" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F8FAFC">Nivel Real</text>

                <rect x="430" y="92" width="136" height="42" rx="10" fill="#064E3B" stroke="#2DD4BF" strokeWidth="2" />
                <text x="498" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="#CCFBF1">Nivel Potencial</text>

                {/* Base faint arc */}
                <path d="M 170 100 Q 300 28 430 100" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
                {/* Animated expanding bridge */}
                <motion.path
                  d="M 170 100 Q 300 28 430 100"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="6"
                  strokeLinecap="round"
                  animate={{
                    pathLength: zdpSolvedMode ? 1 : zdpHintLevel === 0 ? 0.15 : zdpHintLevel === 1 ? 0.55 : 0.9,
                  }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                />
                <rect x="218" y="24" width="164" height="26" rx="8" fill="#7C3AED" />
                <text x="300" y="41" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">
                  ZDP (Pistas: {zdpHintLevel}/2)
                </text>
              </svg>
            </div>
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
            {/* Kuhnian Cycle Ring + Anomaly Gauge SVG */}
            <div className="rounded-2xl bg-[#0F172A] border border-[var(--border-subtle)] p-3 overflow-hidden">
              <svg viewBox="0 0 600 185" className="w-full h-auto block" role="img" aria-label="Ciclo kuhniano y medidor de anomalías científicas">
                {/* Cycle ring */}
                <circle cx="190" cy="92" r="56" fill="none" stroke="#334155" strokeWidth="3" strokeDasharray="6 4" />
                {[
                  { label: 'Ciencia Normal', x: 190, y: 30, active: anomalies === 0 && !converted, color: '#38BDF8' },
                  { label: 'Anomalías', x: 280, y: 92, active: anomalies > 0 && anomalies < 3 && !converted, color: '#F59E0B' },
                  { label: 'Crisis', x: 190, y: 154, active: anomalies >= 3 && !converted, color: '#EF4444' },
                  { label: 'Revolución', x: 100, y: 92, active: converted, color: '#10B981' },
                ].map((stage) => (
                  <g key={stage.label}>
                    <motion.rect
                      x={stage.x - 46}
                      y={stage.y - 14}
                      width="92"
                      height="28"
                      rx="9"
                      fill={stage.active ? stage.color : '#1E293B'}
                      stroke={stage.color}
                      strokeWidth="2"
                      animate={{ scale: stage.active ? 1.07 : 1 }}
                      style={{ transformOrigin: `${stage.x}px ${stage.y}px` }}
                    />
                    <text
                      x={stage.x}
                      y={stage.y + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill={stage.active ? '#0F172A' : '#E2E8F0'}
                    >
                      {stage.label}
                    </text>
                  </g>
                ))}

                {/* Anomaly Gauge */}
                <rect x="370" y="42" width="195" height="98" rx="12" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
                <text x="467" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#F8FAFC">
                  Medidor de anomalías ({anomalies}/3+)
                </text>
                <rect x="392" y="80" width="150" height="14" rx="7" fill="#0F172A" />
                <motion.rect
                  x="392"
                  y="80"
                  height="14"
                  rx="7"
                  fill={anomalies >= 3 ? '#EF4444' : anomalies > 0 ? '#F59E0B' : '#38BDF8'}
                  animate={{ width: Math.min(150, anomalies * 50) }}
                  transition={{ duration: 0.35 }}
                />
                <text x="467" y="118" textAnchor="middle" fontSize="10" fill="#CBD5E1">
                  Paradigma rival: {hasAlternative ? 'Propuesto ✓' : 'No aún'}
                </text>
              </svg>
            </div>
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
          </motion.div>
        </AnimatePresence>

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
