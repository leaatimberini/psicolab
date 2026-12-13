import { test, expect, type Page } from '@playwright/test';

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

function attachErrorListeners(page: Page) {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  return { pageErrors, consoleErrors };
}

test.describe('PsicoLab II — Verificación E2E integral', () => {
  test('todas las rutas principales cargan sin errores de consola ni desbordamiento horizontal', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('main')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(overflow, `Desbordamiento horizontal detectado en ${route}`).toBe(false);
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('flujo interactivo de flashcards, simulador de parciales y PsicoTutor', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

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

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('cambio de tema oscuro, animaciones reducidas, créditos y persistencia en /progreso', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/progreso', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('heading', { name: /Acerca de PsicoLab II y Créditos/i })
    ).toBeVisible();
    await expect(
      page.locator('main').getByRole('link', { name: '@leaa.emanuel', exact: true })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Oscuro', exact: true }).click();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.getAttribute('data-theme'))
      )
      .toBe('dark');

    await page.getByLabel(/Desactivar \/ reducir animaciones/i).check();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.getAttribute('data-reduced-motion'))
      )
      .toBe('true');

    await page.reload({ waitUntil: 'networkidle' });
    const persisted = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      reducedMotion: document.documentElement.getAttribute('data-reduced-motion'),
    }));
    expect(persisted.theme).toBe('dark');
    expect(persisted.reducedMotion).toBe('true');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('niveles 5 y 6 en /estudiar/m1-morin muestran consejos de estructura, autochequeo y confirmación', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/estudiar/m1-morin', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Nivel 5/i }).click();
    await expect(page.getByText(/Consejos de estructura para el parcial:/i)).toBeVisible();

    await page.getByRole('button', { name: /Nivel 6/i }).click();
    await page.getByRole('button', { name: /Comparar con respuesta orientativa/i }).click();
    await expect(page.getByText(/Autochequeo antes de calificarte:/i)).toBeVisible();

    const checkboxes = page.locator('input[type="checkbox"]');
    expect(await checkboxes.count()).toBeGreaterThan(0);
    await checkboxes.first().check();
    await expect(checkboxes.first()).toBeChecked();

    await page.getByRole('button', { name: /Lo pude aplicar y distinguir bien/i }).click();
    const status = page.getByRole('status');
    await expect(status).toBeVisible();
    await expect(status).toContainText(/¡Registrado!/i);

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('filtros vacíos en /casos muestran estado vacío y Limpiar filtros restaura los casos', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/casos', { waitUntil: 'networkidle' });
    await page.getByLabel(/Módulo/i).selectOption('m1-morin');
    await page.getByRole('button', { name: 'Documentados', exact: true }).click();

    await expect(
      page.getByRole('heading', { name: /No hay casos que coincidan con los filtros seleccionados/i })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Limpiar filtros', exact: true }).click();
    await expect(page.getByText('Recitar sin poder aplicar').first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('juego de opción única en /practicar bloquea opciones tras responder y muestra feedback', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/practicar', { waitUntil: 'networkidle' });
    const optionLabels = ['Edgar Morin', 'Thomas Kuhn', 'James Wertsch', 'Jerry Fodor'];
    await page.getByRole('button', { name: 'Edgar Morin', exact: true }).click();

    for (const label of optionLabels) {
      await expect(page.getByRole('button', { name: label, exact: true })).toBeDisabled();
    }
    await expect(page.getByText(/Correcto:/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Siguiente →/i })).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('simulaciones en /laboratorio y escenas en /historias renderizan SVG reactivos sin errores', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/laboratorio', { waitUntil: 'networkidle' });
    await expect(page.getByRole('img', { name: /Red causal interactiva de retroacciones/i })).toBeVisible();

    await page.getByRole('button', { name: /5\. La habitación china/i }).click();
    await expect(
      page.getByRole('img', { name: /Flujo sintáctico en la Habitación China de Searle/i })
    ).toBeVisible();

    await page.getByRole('button', { name: /7\. Zona de desarrollo próximo/i }).click();
    await expect(page.locator('svg[role="img"]').first()).toBeVisible();

    await page.goto('/historias', { waitUntil: 'networkidle' });
    await expect(page.locator('figure svg[role="img"]')).toBeVisible();

    await page.getByRole('button', { name: /Siguiente escena/i }).click();
    await expect(page.getByText(/Escena 2 de/i)).toBeVisible();
    await expect(page.locator('figure svg[role="img"]')).toBeVisible();

    await page.getByRole('button', { name: /Historia 2/i }).click();
    await expect(page.getByRole('heading', { name: /Historia 2:/i })).toBeVisible();
    await expect(page.locator('figure svg[role="img"]')).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('activación por teclado de nodo n-m8-ejes en /mapa actualiza el inspector lateral', async ({
    page,
  }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/mapa', { waitUntil: 'networkidle' });
    const m8Node = page.locator('svg g[role="button"][aria-label*="4 Ejes Integradores"]');
    await expect(m8Node).toBeVisible();
    await m8Node.focus();
    await page.keyboard.press('Enter');

    await expect(page.locator('aside h2', { hasText: '4 Ejes Integradores' })).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
