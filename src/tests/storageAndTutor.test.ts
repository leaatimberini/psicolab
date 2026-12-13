import { describe, it, expect } from 'vitest';
import {
  createDefaultProgress,
  exportProgressJSON,
  parseImportedProgressJSON,
} from '@/features/progress/storage';
import { answerTutorQuery } from '@/features/tutor/localTutorEngine';

describe('Persistencia JSON (Zod) y PsicoTutor Local', () => {
  it('exporta e importa respaldos válidos y rechaza formatos corruptos', () => {
    const fresh = createDefaultProgress();
    fresh.xp = 120;
    fresh.preferences.studentName = 'Sofía';

    const json = exportProgressJSON(fresh);
    const ok = parseImportedProgressJSON(json);
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.data.xp).toBe(120);
      expect(ok.data.preferences.studentName).toBe('Sofía');
    }

    const badJson = parseImportedProgressJSON('{invalido');
    expect(badJson.ok).toBe(false);

    const badSchema = parseImportedProgressJSON(JSON.stringify({ schemaVersion: 'no' }));
    expect(badSchema.ok).toBe(false);
  });

  it('responde con fuentes verificadas sobre conceptos del programa y reconoce incertidumbre fuera del temario', () => {
    const searle = answerTutorQuery('Habitación China de Searle');
    expect(searle.text.toLowerCase()).toContain('sintaxis');
    expect(searle.references.length).toBeGreaterThan(0);

    const outOfScope = answerTutorQuery('receta de empanadas de queso al horno');
    expect(outOfScope.text.toLowerCase()).toContain('no encontré');
  });

  it('responde consultas comparativas con distinciones precisas y fuentes verificadas', () => {
    const res = answerTutorQuery('diferencia entre ZDP e interiorización');
    const lower = res.text.toLowerCase();
    expect(lower).toContain('zdp');
    expect(lower).toContain('interioriz');
    expect(res.references.length).toBeGreaterThan(0);
    const refsJoined = res.references.join(' ').toLowerCase();
    expect(refsJoined).toContain('colombo');
    expect(refsJoined).toContain('wertsch');
  });

  it('rota determinísticamente las respuestas de acciones oral y preguntas según turnIndex', () => {
    for (const action of ['oral', 'preguntas'] as const) {
      const r0a = answerTutorQuery('', action, undefined, 0);
      const r0b = answerTutorQuery('', action, undefined, 0);
      const r1 = answerTutorQuery('', action, undefined, 1);
      const r2 = answerTutorQuery('', action, undefined, 2);

      expect(r0a.text).toBe(r0b.text);
      expect(r0a.references).toEqual(r0b.references);

      expect(new Set([r0a.text, r1.text, r2.text]).size).toBe(3);
      expect(r0a.references.length).toBeGreaterThan(0);
      expect(r1.references.length).toBeGreaterThan(0);
      expect(r2.references.length).toBeGreaterThan(0);
    }
  });
});
