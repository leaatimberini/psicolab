import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="surface-card rounded-2xl p-8 text-center max-w-lg mx-auto my-12 space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center mx-auto">
        <Compass className="w-6 h-6" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-extrabold">Página no encontrada (404)</h1>
      <p className="text-sm text-[var(--fg-secondary)]">
        La ruta que buscás no existe en PsicoLab II. Podés volver al panel principal o
        explorar los 8 módulos de Teorías y Sistemas Psicológicos II.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-4 py-2.5 rounded-xl bg-[#14213D] text-white text-sm font-semibold min-h-11 inline-flex items-center"
        >
          Volver al inicio
        </Link>
        <Link
          href="/estudiar"
          className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-sm font-semibold min-h-11 inline-flex items-center"
        >
          Ir a los módulos
        </Link>
      </div>
    </div>
  );
}
