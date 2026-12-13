import { describe, it, expect } from 'vitest';
import { answerTutorQuery } from '@/features/tutor/localTutorEngine';
import { MIND_MAP_NODES } from '@/content/references/glossaryAndMap';

describe('Gate 2 Regression Probes — PsicoTutor & Mapa SVG', () => {
  it('resuelve consultas comparativas con tildes, mayúsculas y siglas cortas', () => {
    const zdpUpper = answerTutorQuery('ZDP VS INTERIORIZACION');
    expect(zdpUpper.text.toLowerCase()).toContain('zdp');
    expect(zdpUpper.text.toLowerCase()).toContain('interioriz');

    const fpeFps = answerTutorQuery('FPE vs FPS');
    expect(fpeFps.text.toLowerCase()).toContain('fpe');
    expect(fpeFps.text.toLowerCase()).toContain('fps');

    const kuhn = answerTutorQuery('KUHN DEBIL VS FUERTE');
    expect(kuhn.text.toLowerCase()).toContain('kuhn');
    expect(kuhn.text.toLowerCase()).toContain('inconmensurabilidad');

    const progEst = answerTutorQuery('programa vs estrategia');
    expect(progEst.text.toLowerCase()).toContain('programa');
    expect(progEst.text.toLowerCase()).toContain('estrategia');
  });

  it('envolver turnIndex 0..100 y valores límite sin fallos', () => {
    for (let i = 0; i <= 100; i += 1) {
      const rOral = answerTutorQuery('', 'oral', undefined, i);
      const rPreg = answerTutorQuery('', 'preguntas', undefined, i);
      expect(rOral.references.length).toBeGreaterThan(0);
      expect(rPreg.references.length).toBeGreaterThan(0);
    }
    expect(answerTutorQuery('', 'oral', undefined, -1).references.length).toBeGreaterThan(0);
    expect(answerTutorQuery('', 'preguntas', undefined, Number.NaN).references.length).toBeGreaterThan(0);
  });

  it('no devuelve falsos positivos del glosario ante tokens vacíos, stopwords o fragmentos de 1–2 caracteres', () => {
    const nonTopicShortOrStopwords = ['no', 'si', 'de', 'la', 'a', 'e', 'o', 'y', 'como', 'para', 'con'];
    for (const q of nonTopicShortOrStopwords) {
      const res = answerTutorQuery(q);
      expect(res.text.toLowerCase(), `Falso positivo para consulta "${q}"`).toContain('no encontré');
    }
  });

  it('todos los nodos del mapa SVG (incluyendo n-m8-ejes) caben en viewBox 840x620 sin recorte ni solapamiento', () => {
    const W = 212;
    const H = 64;
    const VIEW_W = 840;
    const VIEW_H = 620;
    for (const n of MIND_MAP_NODES) {
      expect(n.x - W / 2).toBeGreaterThanOrEqual(0);
      expect(n.x + W / 2).toBeLessThanOrEqual(VIEW_W);
      expect(n.y - H / 2).toBeGreaterThanOrEqual(0);
      expect(n.y + H / 2).toBeLessThanOrEqual(VIEW_H);
    }
    for (let i = 0; i < MIND_MAP_NODES.length; i += 1) {
      for (let j = i + 1; j < MIND_MAP_NODES.length; j += 1) {
        const a = MIND_MAP_NODES[i];
        const b = MIND_MAP_NODES[j];
        const overlapX = Math.abs(a.x - b.x) < W;
        const overlapY = Math.abs(a.y - b.y) < H;
        expect(overlapX && overlapY, `Solapamiento entre ${a.id} y ${b.id}`).toBe(false);
      }
    }
  });
});
