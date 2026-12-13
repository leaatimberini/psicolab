import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { SourceClassification, MasteryState } from '@/types/academic-helpers';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateAR(iso: string | null): string {
  if (!iso) return 'Sin definir';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Fecha inválida';
  return d.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function daysUntil(iso: string | null): number | null {
  if (!iso) return null;
  const target = new Date(iso);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export const SOURCE_BADGE_META: Record<
  SourceClassification,
  { label: string; tone: string }
> = {
  apunte: {
    label: 'Contenido del apunte',
    tone: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200',
  },
  bibliografia_verificada: {
    label: 'Ampliación verificada',
    tone: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
  },
  ejemplo_didactico: {
    label: 'Ejemplo didáctico original',
    tone: 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200',
  },
  caso_documentado: {
    label: 'Caso / estudio documentado',
    tone: 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200',
  },
  caso_hipotetico: {
    label: 'Caso hipotético',
    tone: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  },
  comparacion_pedagogica: {
    label: 'Comparación pedagógica',
    tone: 'bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200',
  },
};

export const MASTERY_META: Record<
  MasteryState,
  { label: string; colorClass: string; percent: number }
> = {
  sin_estudiar: {
    label: 'Sin estudiar',
    colorClass: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    percent: 0,
  },
  en_exploracion: {
    label: 'En exploración',
    colorClass: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200',
    percent: 25,
  },
  en_aprendizaje: {
    label: 'En aprendizaje',
    colorClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200',
    percent: 50,
  },
  necesita_refuerzo: {
    label: 'Necesita refuerzo',
    colorClass: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
    percent: 35,
  },
  comprendido: {
    label: 'Comprendido',
    colorClass: 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200',
    percent: 80,
  },
  consolidado: {
    label: 'Consolidado',
    colorClass: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
    percent: 100,
  },
};

export function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
