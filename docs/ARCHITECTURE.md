# Arquitectura Técnica — PsicoLab II

## 1. Stack Tecnológico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript estricto (`strict: true`).
- **Estilos:** Tailwind CSS v4 con variables CSS semánticas para modo Claro, Oscuro y Lectura (`[data-theme]`), escalado tipográfico (`[data-font-scale]`), reducción de movimiento (`[data-reduced-motion]` + `prefers-reduced-motion`) y soporte de impresión/PDF (`@media print`).
- **Iconografía y validación:** `lucide-react`, `zod` (validación estricta de esquemas de persistencia y respaldos JSON).
- **Testing:** Vitest + Testing Library (auditoría académica y lógica adaptativa) + Playwright (E2E en escritorio y móvil).
- **Zero-cost / Offline-first:** 100% estático + estado cliente local (`localStorage` + espejo en `IndexedDB`) + Service Worker (`/sw.js`) y Web App Manifest (`/manifest.webmanifest`). No requiere APIs externas de pago ni funciones serverless costosas en Vercel.

## 2. Separación de Responsabilidades

- `src/content/`: Datos académicos puros completamente desacoplados de la UI (`modules/`, `concepts/`, `stories/`, `cases/`, `questions/`, `flashcards/`, `references/`). Agregar nuevos autores, preguntas o historias no requiere tocar los componentes visuales.
- `src/features/`: Lógica de dominio reutilizable:
  - `spaced-repetition/engine.ts`: intervalos adaptables (misma sesión, 1d, 3d, 7d, 14d), compresión por cercanía del parcial y evaluación de estados de dominio (nunca marca consolidado por un único acierto).
  - `progress/storage.ts` & `ProgressContext.tsx`: guardado automático, recuperación de simulacros en curso, exportación/importación JSON validada con Zod y migraciones versionadas.
  - `tutor/localTutorEngine.ts`: motor determinista local sobre el corpus verificado con manejo explícito de incertidumbre fuera del temario.
- `src/components/`: Componentes de interfaz (`ui/AppShell.tsx`, `learning/MecanicismoTable.tsx`, `stories/StoryIllustration.tsx`).
- `src/app/`: Rutas App Router mobile-first con barra de navegación inferior en móvil y barra lateral en escritorio.

## 3. Seguridad y Privacidad

- Headers HTTP de seguridad configurados en `next.config.ts` (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Sin rastreadores publicitarios, sin recolección de datos clínicos ni personales obligatorios y sin claves expuestas en frontend.
