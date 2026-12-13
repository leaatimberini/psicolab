'use client';

import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="surface-card rounded-2xl p-8 text-center max-w-lg mx-auto my-12 space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
        <AlertTriangle className="w-6 h-6" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-extrabold">Ocurrió un inconveniente inesperado</h1>
      <p className="text-sm text-[var(--fg-secondary)]">
        Tu progreso local permanece guardado en el navegador. Podés reintentar cargar esta
        pantalla o volver al inicio.
      </p>
      {error.message && (
        <p className="text-xs text-[var(--fg-muted)] font-mono bg-[var(--bg-surface-muted)] p-2 rounded-lg">
          {error.message}
        </p>
      )}
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold min-h-11"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold min-h-11 inline-flex items-center"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
