'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Network, ZoomIn, ZoomOut, Search, ListTree, Share2 } from 'lucide-react';
import { MIND_MAP_EDGES, MIND_MAP_NODES } from '@/content/references/glossaryAndMap';
import { useProgress } from '@/features/progress/ProgressContext';
import { MASTERY_META } from '@/lib/utils';

const RELATION_COLORS = {
  influencia_documentada: { stroke: '#10B981', label: 'Influencia documentada' },
  diferencia_teorica: { stroke: '#F59E0B', label: 'Diferencia teórica' },
  relacion_pedagogica: { stroke: '#7C3AED', label: 'Relación pedagógica' },
};

function splitNodeLabel(label: string): [string, string | null] {
  if (label.length <= 21) return [label, null];
  const mid = Math.floor(label.length / 2);
  let bestIdx = -1;
  let bestDist = Infinity;
  for (let i = 0; i < label.length; i += 1) {
    if (label[i] === ' ') {
      const dist = Math.abs(i - mid);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
  }
  if (bestIdx <= 0) return [label, null];
  return [label.slice(0, bestIdx), label.slice(bestIdx + 1)];
}

export default function MapaPage() {
  const { store } = useProgress();
  const shouldReduceMotion = useReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState(MIND_MAP_NODES[0].id);
  const [search, setSearch] = useState('');
  const [authorFilter, setAuthorFilter] = useState('todos');
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'grafo' | 'tarjetas'>('grafo');

  const authors = useMemo(
    () => Array.from(new Set(MIND_MAP_NODES.map((n) => n.author))),
    []
  );

  const visibleNodes = useMemo(() => {
    return MIND_MAP_NODES.filter((n) => {
      if (authorFilter !== 'todos' && n.author !== authorFilter) return false;
      if (
        search.trim() &&
        !`${n.label} ${n.author} ${n.definition}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [authorFilter, search]);

  const selectedNode =
    MIND_MAP_NODES.find((n) => n.id === selectedNodeId) ?? MIND_MAP_NODES[0];

  const connectedEdges = MIND_MAP_EDGES.filter(
    (e) => e.from === selectedNode.id || e.to === selectedNode.id
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Mapa Mental Interactivo — Todo está conectado
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Red de autores, teorías y relaciones epistemológicas
        </h1>
        <p className="text-sm text-[var(--fg-secondary)] max-w-2xl">
          Explorá cómo dialogan los 8 módulos del programa. Cada conexión especifica si es una
          influencia documentada, una diferencia teórica o una relación pedagógica.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar concepto o autor..."
            aria-label="Buscar concepto o autor en el mapa"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
          />
        </div>

        <select
          value={authorFilter}
          onChange={(e) => setAuthorFilter(e.target.value)}
          aria-label="Filtrar por autor"
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold min-h-10"
        >
          <option value="todos">Todos los autores</option>
          {authors.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('grafo')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border min-h-10 ${
              viewMode === 'grafo' ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
            }`}
          >
            <Network className="w-4 h-4" aria-hidden="true" />
            Mapa visual
          </button>
          <button
            type="button"
            onClick={() => setViewMode('tarjetas')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border min-h-10 ${
              viewMode === 'tarjetas' ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]' : 'surface-card'
            }`}
          >
            <ListTree className="w-4 h-4" aria-hidden="true" />
            Vista tarjetas / móvil
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs">
        {Object.entries(RELATION_COLORS).map(([k, v]) => (
          <span key={k} className="inline-flex items-center gap-1.5 font-semibold">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: v.stroke }}
            />
            {v.label}
          </span>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Map or Cards View */}
        <div className="lg:col-span-2 surface-card rounded-2xl p-4 space-y-3">
          {viewMode === 'grafo' ? (
            <>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                  aria-label="Alejar mapa"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-10 min-h-10 flex items-center justify-center"
                >
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-bold">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                  aria-label="Acercar mapa"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] min-w-10 min-h-10 flex items-center justify-center"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="overflow-auto rounded-xl bg-[var(--bg-surface-muted)]/60 border border-[var(--border-subtle)]">
                <svg
                  viewBox="0 0 840 620"
                  style={{ width: `${Math.round(100 * zoom)}%`, minWidth: '580px' }}
                  className="h-auto block"
                  role="img"
                  aria-label="Mapa conceptual interactivo de Teorías y Sistemas Psicológicos II"
                >
                  {MIND_MAP_EDGES.map((edge) => {
                    const a = MIND_MAP_NODES.find((n) => n.id === edge.from);
                    const b = MIND_MAP_NODES.find((n) => n.id === edge.to);
                    if (!a || !b) return null;
                    const active = edge.from === selectedNode.id || edge.to === selectedNode.id;
                    return (
                      <line
                        key={edge.id}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={RELATION_COLORS[edge.relationType].stroke}
                        strokeWidth={active ? 4 : 2}
                        strokeOpacity={active ? 1 : 0.45}
                        strokeDasharray={edge.relationType === 'relacion_pedagogica' ? '6 4' : undefined}
                      />
                    );
                  })}

                  {MIND_MAP_NODES.map((node) => {
                    const isVisible = visibleNodes.some((v) => v.id === node.id);
                    const isSelected = node.id === selectedNode.id;
                    const studied = node.conceptId && store.conceptProgress[node.conceptId];
                    const [line1, line2] = splitNodeLabel(node.label);
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        tabIndex={0}
                        role="button"
                        aria-label={`${node.label} — ${node.author}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedNodeId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-[#F59E0B] [&:focus-visible>rect]:stroke-[3]"
                        opacity={isVisible ? 1 : 0.25}
                      >
                        <motion.rect
                          x="-106"
                          y="-32"
                          width="212"
                          height="64"
                          rx="16"
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { scale: isSelected ? 1.04 : 1 }
                          }
                          transition={{ duration: 0.16 }}
                          fill={isSelected ? '#7C3AED' : '#14213D'}
                          stroke={studied ? '#2DD4BF' : '#94A3B8'}
                          strokeWidth={isSelected ? 3 : 1.5}
                        />
                        {line2 ? (
                          <text
                            textAnchor="middle"
                            y="-10"
                            fill="#FFFFFF"
                            fontSize="11.5"
                            fontWeight="700"
                            fontFamily="system-ui, sans-serif"
                          >
                            <tspan x="0" dy="0">
                              {line1}
                            </tspan>
                            <tspan x="0" dy="14">
                              {line2}
                            </tspan>
                          </text>
                        ) : (
                          <text
                            textAnchor="middle"
                            y="-4"
                            fill="#FFFFFF"
                            fontSize="12"
                            fontWeight="700"
                            fontFamily="system-ui, sans-serif"
                          >
                            {line1}
                          </text>
                        )}
                        <text
                          textAnchor="middle"
                          y={line2 ? '21' : '15'}
                          fill="#CBD5E1"
                          fontSize="10"
                          fontFamily="system-ui, sans-serif"
                        >
                          {node.author}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {visibleNodes.map((node) => {
                const mastery =
                  (node.conceptId && store.conceptProgress[node.conceptId]?.mastery) ||
                  'sin_estudiar';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-4 rounded-xl border text-left space-y-1.5 ${
                      node.id === selectedNode.id
                        ? 'border-[#7C3AED] bg-[#7C3AED]/10'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm">{node.label}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MASTERY_META[mastery].colorClass}`}>
                        {MASTERY_META[mastery].label}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--fg-muted)]">{node.author}</p>
                    <p className="text-xs text-[var(--fg-secondary)] line-clamp-2">
                      {node.definition}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Node Inspector */}
        <aside className="surface-card rounded-2xl p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div>
                <p className="text-xs font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                  {selectedNode.author}
                </p>
                <h2 className="text-lg font-extrabold">{selectedNode.label}</h2>
              </div>

              <div className="space-y-2.5 text-sm">
                <p>
                  <strong>Definición:</strong> {selectedNode.definition}
                </p>
                <p>
                  <strong>Ejemplo:</strong> {selectedNode.example}
                </p>
                <p className="text-amber-800 dark:text-amber-200 text-xs bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl">
                  <strong>No confundir:</strong> {selectedNode.distinction}
                </p>
                <p className="text-xs">
                  <strong>Posible pregunta de parcial:</strong> {selectedNode.examQuestion}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-xs font-bold flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Conexiones ({connectedEdges.length})
                </p>
                {connectedEdges.map((edge) => {
                  const otherId = edge.from === selectedNode.id ? edge.to : edge.from;
                  const other = MIND_MAP_NODES.find((n) => n.id === otherId);
                  if (!other) return null;
                  return (
                    <button
                      key={edge.id}
                      type="button"
                      onClick={() => setSelectedNodeId(other.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-[var(--bg-surface-muted)] hover:bg-[#7C3AED]/15 text-xs space-y-0.5 transition-colors"
                    >
                      <p className="font-bold">→ {other.label}</p>
                      <p className="text-[var(--fg-muted)]">
                        {RELATION_COLORS[edge.relationType].label}: {edge.label}
                      </p>
                    </button>
                  );
                })}
              </div>

              <Link
                href={`/estudiar/${selectedNode.moduleId}${
                  selectedNode.conceptId ? `?concepto=${selectedNode.conceptId}` : ''
                }`}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#14213D] dark:bg-[#7C3AED] text-white text-xs font-bold min-h-11"
              >
                Estudiar este concepto en 6 niveles →
              </Link>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}
