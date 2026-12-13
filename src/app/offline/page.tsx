import Link from 'next/link';
import { WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="surface-card rounded-2xl p-8 text-center max-w-lg mx-auto my-12 space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
        <WifiOff className="w-6 h-6" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-extrabold">Estás sin conexión a Internet</h1>
      <p className="text-sm text-[var(--fg-secondary)]">
        Los módulos, flashcards, resúmenes, juegos y simulacros ya descargados en tu caché
        local siguen disponibles para estudiar sin conexión. Tu progreso se guarda en este
        dispositivo.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-4 py-2.5 rounded-xl bg-[#14213D] text-white text-sm font-semibold min-h-11 inline-flex items-center"
        >
          Ir al inicio
        </Link>
        <Link
          href="/estudiar"
          className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold min-h-11 inline-flex items-center"
        >
          Abrir módulos
        </Link>
      </div>
    </div>
  );
}
