'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MessageCircleQuestion, Send, ShieldCheck, BookOpen } from 'lucide-react';
import { ALL_CONCEPTS } from '@/content/concepts';
import {
  answerTutorQuery,
  type TutorQuickAction,
  type TutorResponse,
} from '@/features/tutor/localTutorEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'tutor';
  text: string;
  references?: string[];
  suggestedModuleId?: string;
  suggestedConceptId?: string;
}

const QUICK_ACTIONS: { id: TutorQuickAction; label: string }[] = [
  { id: 'facil', label: 'No entendí este concepto' },
  { id: 'otra_manera', label: 'Explicámelo de otra manera' },
  { id: 'ejemplo', label: 'Dame un ejemplo cotidiano' },
  { id: 'historia', label: 'Explicámelo mediante una historia' },
  { id: 'comparar', label: 'Comparalo con otro autor' },
  { id: 'preguntas', label: 'Haceme preguntas' },
  { id: 'oral', label: 'Tomame un oral' },
  { id: 'parcial', label: 'Mostrame cómo responderlo en el parcial' },
  { id: 'relacionar', label: 'Ayudame a relacionar estos conceptos' },
];

export default function TutorPage() {
  const shouldReduceMotion = useReducedMotion();
  const [input, setInput] = useState('');
  const [lastConceptId, setLastConceptId] = useState<string | undefined>('m1-complejidad-polos');
  const [turnIndex, setTurnIndex] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'tutor',
      text: '¡Hola! Soy PsicoTutor. Funciono 100% local y sin conexión sobre el corpus verificado de Teorías y Sistemas Psicológicos II. Preguntame por cualquier autor o concepto (ej. «Habitación China», «Kuhn fuerte», «gesto de señalar», «ZDP», «integración jerárquica») o usá las acciones rápidas.',
      references: ['Motor local verificado — resumen parcial- tysp2.docx.pdf'],
    },
  ]);

  const activeContextConcept = lastConceptId
    ? ALL_CONCEPTS.find((c) => c.id === lastConceptId)
    : undefined;

  const sendMessage = (text: string, action?: TutorQuickAction) => {
    const trimmed = text.trim();
    const userLabel =
      trimmed ||
      QUICK_ACTIONS.find((a) => a.id === action)?.label ||
      'Consulta de estudio';

    const reply: TutorResponse = answerTutorQuery(trimmed, action, lastConceptId, turnIndex);
    setTurnIndex((t) => t + 1);
    if (reply.suggestedConceptId) {
      setLastConceptId(reply.suggestedConceptId);
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${turnIndex}`, role: 'user', text: userLabel },
      {
        id: `t-${turnIndex}`,
        role: 'tutor',
        text: reply.text,
        references: reply.references,
        suggestedModuleId: reply.suggestedModuleId,
        suggestedConceptId: reply.suggestedConceptId,
      },
    ]);
    setInput('');
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          PsicoTutor — 100% Local, Verificado y Offline-First
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <MessageCircleQuestion className="w-7 h-7 text-[#7C3AED]" aria-hidden="true" />
          Consultá dudas sobre el programa
        </h1>
        <p className="text-xs text-[var(--fg-muted)] flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          Motor determinista sin APIs de pago ni claves externas: responde solo con fuentes del
          proyecto y no reemplaza la devolución de un docente real.
        </p>
      </div>

      {/* Active context topic pill */}
      {activeContextConcept && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7C3AED]/10 text-[#6D28D9] dark:text-[#A78BFA] font-semibold">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Tema en contexto: {activeContextConcept.title} ({activeContextConcept.author})
          </span>
        </div>
      )}

      {/* 9 Quick Actions */}
      <div className="flex flex-wrap gap-1.5" aria-label="Acciones rápidas de PsicoTutor">
        {QUICK_ACTIONS.map((qa) => (
          <button
            key={qa.id}
            type="button"
            onClick={() => sendMessage(input, qa.id)}
            className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#7C3AED] text-xs font-semibold min-h-10 transition-colors"
          >
            {qa.label}
          </button>
        ))}
      </div>

      {/* Conversation Log */}
      <section
        aria-live="polite"
        className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 min-h-[340px] max-h-[520px] overflow-y-auto"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#14213D] text-white dark:bg-[#7C3AED]'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--fg-primary)]'
                }`}
              >
                {m.text}
                {m.references && m.references.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--fg-muted)] space-y-1">
                    <p>
                      <strong>Fuentes consultadas:</strong> {m.references.join(' · ')}
                    </p>
                    {m.suggestedModuleId && (
                      <Link
                        href={`/estudiar/${m.suggestedModuleId}${
                          m.suggestedConceptId ? `?concepto=${m.suggestedConceptId}` : ''
                        }`}
                        className="inline-block font-bold text-[#7C3AED] dark:text-[#A78BFA] underline"
                      >
                        Abrir este concepto en el módulo →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) sendMessage(input);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribí un concepto, autor o duda (ej. «diferencia entre ZDP e interiorización»)..."
          aria-label="Escribir consulta para PsicoTutor"
          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm min-h-12"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#7C3AED] text-white text-xs font-bold min-h-12"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          Consultar
        </button>
      </form>
    </div>
  );
}
