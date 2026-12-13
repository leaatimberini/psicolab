# PsicoLab II — Aprendé, comprendé y conectá

Plataforma educativa web interactiva, mobile-first y offline-first diseñada como **herramienta independiente de apoyo al estudio** para estudiantes de primer año de la Licenciatura en Psicología (UAI, Argentina) que preparan el parcial de **Teorías y Sistemas Psicológicos II**.

> **Aviso importante:** PsicoLab II es un proyecto educativo independiente y **no es una plataforma oficial de la UAI**. No garantiza la aprobación del parcial ni sustituye la lectura de la bibliografía obligatoria de la cátedra.

## Funcionalidades Principales

- **8 Módulos completos (7 bloques bibliográficos + Módulo 8 integrador)** basados en `resumen parcial- tysp2.docx.pdf`, cada uno con **6 niveles de profundidad pedagógica** (Explicámelo fácil → Teoría → Ejemplos → Conexiones → Cómo responder en el parcial → Desafío de transferencia).
- **PsicoHistorias (`/historias`):** 6 capítulos ilustrados con SVG editoriales originales, decisiones interactivas, transcripción accesible y pregunta de parcial.
- **PsicoLab (`/laboratorio`):** 8 simulaciones interactivas (Complejidad, Todo y partes, Programa vs. Estrategia, Construí tu conocimiento, Habitación China, Herramientas y signos, ZDP, Revolución científica) con declaración explícita de alcances y límites.
- **Detective de la Psicología (`/casos`):** 25 casos aplicados (hipotéticos originales y casos/estudios documentados).
- **Mapa Conceptual «Todo está conectado» (`/mapa`):** grafo SVG interactivo con zoom, búsqueda, filtros y vista móvil en tarjetas.
- **11 Juegos Educativos + 150 Flashcards Inteligentes (`/practicar` y `/practicar/flashcards`).**
- **Simulador de Parciales (`/examenes`):** 10 modelos configurables, modo examen/práctica, guardado automático de borrador, rúbricas transparentes y diagnóstico por módulo.
- **Guías de Estudio y Modo Urgencia (`/guias`):** 7 recorridos según tiempo disponible + planificación por fecha de parcial.
- **Biblioteca de Resúmenes (`/resumenes`):** resúmenes por autor, glosario buscable, tabla interactiva Mecanicismo vs. Organicismo (PDF pág. 5), línea de tiempo y versión imprimible/PDF.
- **PsicoTutor (`/tutor`):** tutor conversacional 100% local y verificado (sin APIs externas).
- **Progreso y Respaldos (`/progreso`):** modos Claro/Oscuro/Lectura/Concentración, tamaño de texto, reducción de movimiento, exportación e importación JSON validada con Zod.

## Comandos

```bash
npm install
npm run dev        # Servidor de desarrollo
npm run lint       # ESLint
npm run typecheck  # TypeScript estricto
npm run test       # Tests unitarios y auditoría académica (Vitest)
npm run build      # Compilación de producción para Vercel
npm run test:e2e   # Tests End-to-End (Playwright)
```

## Documentación Técnica y Académica

- [docs/ACADEMIC_SOURCES.md](./docs/ACADEMIC_SOURCES.md)
- [docs/ACADEMIC_VALIDATION.md](./docs/ACADEMIC_VALIDATION.md)
- [docs/CONTENT_COVERAGE.md](./docs/CONTENT_COVERAGE.md)
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)
- [docs/TEST_REPORT.md](./docs/TEST_REPORT.md)

## Créditos

Proyecto ideado y mantenido por **Leandro Emanuel Timberini** — Instagram: [@leaa.emanuel](https://instagram.com/leaa.emanuel).
