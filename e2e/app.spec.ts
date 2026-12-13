import { test, expect } from '@playwright/test';

const ROUTES = [
  '/',
  '/estudiar',
  '/estudiar/m1-morin',
  '/estudiar/m4-pozo-cognitivas',
  '/historias',
  '/laboratorio',
  '/casos',
  '/mapa',
  '/practicar',
  '/practicar/flashcards',
  '/examenes',
  '/guias',
  '/resumenes',
  '/tutor',
  '/progreso',
];

test.describe('PsicoLab II — Verificación E2E integral', () => {
  test('todas las rutas principales cargan sin errores de consola ni desbordamiento horizontal', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('main')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(overflow, `Desbordamiento horizontal detectado en ${route}`).toBe(false);
    }

    expect(errors).toEqual([]);
  });

  test('flujo interactivo de flashcards, simulador de parciales y PsicoTutor', async ({ page }) => {
    // 1. Flashcards
    await page.goto('/practicar/flashcards');
    await page.getByRole('button', { name: /Revelar respuesta/i }).click();
    await page.getByRole('button', { name: /Lo recordé/i }).click();

    // 2. PsicoTutor
    await page.goto('/tutor');
    await page
      .getByLabel('Escribir consulta para PsicoTutor')
      .fill('Habitación China de Searle');
    await page.getByRole('button', { name: /Consultar/i }).click();
    await expect(page.getByText(/Fuentes consultadas/i).last()).toBeVisible();

    // 3. Simulador de parciales
    await page.goto('/examenes');
    await page.getByRole('button', { name: /Comenzar simulacro/i }).first().click();
    await expect(page.getByText(/Pregunta 1 de/i)).toBeVisible();
    await page.getByRole('button', { name: /Entregar simulacro/i }).click();
    await expect(page.getByText(/Resultado del simulacro/i)).toBeVisible();
  });

  test('cambio de tema oscuro y persistencia en /progreso', async ({ page }) => {
    await page.goto('/progreso');
    await page.getByRole('button', { name: 'Oscuro', exact: true }).click();
    const theme = await page.evaluate(() =>
      document.documentElement.getAttribute('data-theme')
    );
    expect(theme).toBe('dark');
  });
});
