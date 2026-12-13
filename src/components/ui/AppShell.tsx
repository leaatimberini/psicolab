'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig, motion } from 'motion/react';
import {
  Home,
  BookOpen,
  Gamepad2,
  ClipboardCheck,
  BarChart3,
  FlaskConical,
  BookMarked,
  Network,
  MessageCircleQuestion,
  SearchCode,
  FileText,
  Clock,
  Sun,
  Moon,
  BookText,
  Focus,
  WifiOff,
  Sparkles,
} from 'lucide-react';
import { useProgress } from '@/features/progress/ProgressContext';
import { cn } from '@/lib/utils';
import type { ThemeMode } from '@/types/learning';

const MOBILE_NAV = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/estudiar', label: 'Estudiar', icon: BookOpen },
  { href: '/practicar', label: 'Practicar', icon: Gamepad2 },
  { href: '/examenes', label: 'Exámenes', icon: ClipboardCheck },
  { href: '/progreso', label: 'Progreso', icon: BarChart3 },
];

const DESKTOP_PRIMARY = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/estudiar', label: 'Módulos (1–8)', icon: BookOpen },
  { href: '/historias', label: 'PsicoHistorias', icon: BookMarked },
  { href: '/laboratorio', label: 'PsicoLab', icon: FlaskConical },
  { href: '/casos', label: 'Detective de Casos', icon: SearchCode },
  { href: '/mapa', label: 'Todo está conectado', icon: Network },
];

const DESKTOP_PRACTICE = [
  { href: '/practicar', label: 'Juegos y Flashcards', icon: Gamepad2 },
  { href: '/examenes', label: 'Simulador de Parciales', icon: ClipboardCheck },
  { href: '/guias', label: 'Guías y Urgencia', icon: Clock },
  { href: '/resumenes', label: 'Biblioteca de Resúmenes', icon: FileText },
  { href: '/tutor', label: 'PsicoTutor', icon: MessageCircleQuestion },
  { href: '/progreso', label: 'Progreso y Ajustes', icon: BarChart3 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { store, updatePreferences } = useProgress();
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const syncOnline = () => setIsOffline(!navigator.onLine);
    syncOnline();
    window.addEventListener('online', syncOnline);
    window.addEventListener('offline', syncOnline);

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }

    return () => {
      window.removeEventListener('online', syncOnline);
      window.removeEventListener('offline', syncOnline);
    };
  }, []);

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'reading'];
    const next = order[(order.indexOf(store.preferences.theme) + 1) % order.length];
    updatePreferences({ theme: next });
  };

  const themeLabel =
    store.preferences.theme === 'dark'
      ? 'Oscuro'
      : store.preferences.theme === 'reading'
      ? 'Lectura'
      : 'Claro';

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <MotionConfig reducedMotion={store.preferences.reducedMotion ? 'always' : 'user'}>
    <div className="min-h-dvh flex flex-col lg:flex-row">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#14213D] focus:px-4 focus:py-2 focus:text-white"
      >
        Ir al contenido principal
      </a>

      {/* Desktop Sidebar */}
      {!store.preferences.focusMode && (
        <aside
          aria-label="Navegación principal de escritorio"
          className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] z-30 no-print"
        >
          <div className="p-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#14213D] to-[#7C3AED] flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5 text-[#2DD4BF]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-extrabold text-base tracking-tight leading-tight">
                  PsicoLab II
                </p>
                <p className="text-[11px] text-[var(--fg-muted)] leading-tight">
                  Aprendé, comprendé y conectá
                </p>
              </div>
            </Link>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
            <div>
              <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                Aprender y Explorar
              </p>
              <ul className="space-y-1">
                {DESKTOP_PRIMARY.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors',
                          active
                            ? 'text-white'
                            : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-surface-muted)]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="desktop-nav-active"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-xl bg-[#14213D] dark:bg-[#7C3AED]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="relative z-10">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
                Practicar y Rendir
              </p>
              <ul className="space-y-1">
                {DESKTOP_PRACTICE.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors',
                          active
                            ? 'text-white'
                            : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-surface-muted)]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="desktop-nav-active"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-xl bg-[#14213D] dark:bg-[#7C3AED]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="relative z-10">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleTheme}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] transition-colors min-h-10"
                aria-label={`Cambiar tema visual. Actual: ${themeLabel}`}
              >
                {store.preferences.theme === 'dark' ? (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                ) : store.preferences.theme === 'reading' ? (
                  <BookText className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{themeLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => updatePreferences({ focusMode: true })}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] transition-colors min-h-10"
                aria-label="Activar modo concentración"
                title="Modo concentración"
              >
                <Focus className="w-4 h-4" aria-hidden="true" />
                <span>Foco</span>
              </button>
            </div>
            <p className="text-[10px] text-[var(--fg-muted)] px-1 leading-snug">
              Herramienta independiente de estudio (no oficial UAI). Creado por{' '}
              <a
                href="https://instagram.com/leaa.emanuel"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#7C3AED] dark:text-[#2DD4BF] hover:underline"
              >
                @leaa.emanuel
              </a>
              .
            </p>
          </div>
        </aside>
      )}

      {/* Main Column */}
      <div
        className={cn(
          'flex-1 flex flex-col min-w-0',
          !store.preferences.focusMode && 'lg:pl-68'
        )}
      >
        {/* Top Mobile Header / Focus Bar */}
        <header className="sticky top-0 z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur pt-safe no-print">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Link
                href="/"
                className={cn(
                  'flex items-center gap-2 font-extrabold text-base tracking-tight truncate',
                  !store.preferences.focusMode && 'lg:hidden'
                )}
              >
                <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#14213D] to-[#7C3AED] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                </span>
                <span className="truncate">PsicoLab II</span>
              </Link>
              {isOffline && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                  <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                  Sin conexión
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {store.preferences.focusMode ? (
                <button
                  type="button"
                  onClick={() => updatePreferences({ focusMode: false })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#7C3AED] text-white min-h-10"
                >
                  <Focus className="w-3.5 h-3.5" aria-hidden="true" />
                  Salir de modo foco
                </button>
              ) : (
                <>
                  <Link
                    href="/tutor"
                    className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-subtle)] text-[var(--fg-secondary)]"
                    aria-label="Abrir PsicoTutor"
                  >
                    <MessageCircleQuestion className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={cycleTheme}
                    className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-subtle)] text-[var(--fg-secondary)]"
                    aria-label={`Cambiar tema visual. Actual: ${themeLabel}`}
                  >
                    {store.preferences.theme === 'dark' ? (
                      <Moon className="w-4 h-4" aria-hidden="true" />
                    ) : store.preferences.theme === 'reading' ? (
                      <BookText className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Sun className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => updatePreferences({ focusMode: true })}
                    className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-subtle)] text-[var(--fg-secondary)]"
                    aria-label="Activar modo concentración"
                  >
                    <Focus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="hidden lg:flex items-center gap-3 text-xs text-[var(--fg-muted)]">
                    <span className="font-semibold text-[var(--fg-primary)]">
                      {store.xp} XP
                    </span>
                    <Link
                      href="/tutor"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#7C3AED]/10 text-[#6D28D9] dark:text-[#A78BFA] font-semibold hover:bg-[#7C3AED]/20 transition-colors"
                    >
                      <MessageCircleQuestion className="w-3.5 h-3.5" aria-hidden="true" />
                      PsicoTutor
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main
          id="contenido-principal"
          className={cn(
            'flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:px-6',
            !store.preferences.focusMode && 'pb-24 lg:pb-10'
          )}
        >
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
          <footer className="mt-10 pt-4 border-t border-[var(--border-subtle)] text-center text-xs text-[var(--fg-muted)] no-print">
            PsicoLab II · Herramienta independiente de apoyo al estudio (no oficial UAI) ·
            Créditos:{' '}
            <a
              href="https://instagram.com/leaa.emanuel"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#7C3AED] dark:text-[#2DD4BF] hover:underline"
            >
              Instagram @leaa.emanuel
            </a>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      {!store.preferences.focusMode && (
        <nav
          aria-label="Navegación inferior móvil"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur pb-safe no-print"
        >
          <ul className="grid grid-cols-5 max-w-lg mx-auto px-1 pt-1.5">
            {MOBILE_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl min-h-12 text-[11px] font-semibold transition-colors',
                      active
                        ? 'text-[#7C3AED] dark:text-[#2DD4BF]'
                        : 'text-[var(--fg-muted)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="mobile-nav-active"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute inset-x-1.5 inset-y-0.5 rounded-xl bg-[#7C3AED]/10 dark:bg-[#2DD4BF]/15"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 w-5 h-5" aria-hidden="true" />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
    </MotionConfig>
  );
}
