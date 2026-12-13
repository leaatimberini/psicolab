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
});
