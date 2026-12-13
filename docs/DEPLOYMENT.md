# Guía de Despliegue en Vercel — PsicoLab II

## 1. Requisitos Previos

- Cuenta en [Vercel](https://vercel.com/) y repositorio Git (GitHub, GitLab o Bitbucket).
- No se requieren variables de entorno ni API keys externas: toda la plataforma (incluido PsicoTutor) funciona 100% local y offline-first.

## 2. Pasos Exactos para Publicar en Vercel

1. Subir la carpeta `psicolab-ii/` a un repositorio Git remoto:
   ```bash
   cd psicolab-ii
   git remote add origin <URL_DE_TU_REPOSITORIO>
   git push -u origin main
   ```
2. Ingresar a Vercel → **Add New Project** → importar el repositorio.
3. Verificar la configuración detectada automáticamente por Vercel:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Output Directory:** `.next` (por defecto)
   - *(Si el repositorio contiene también la carpeta padre con el PDF, configurar **Root Directory** = `psicolab-ii`).*
4. Presionar **Deploy**.

## 3. Verificación Local antes de Desplegar

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

## 4. Limitaciones Conocidas de Safari / iOS y PWA

- En iOS Safari, el almacenamiento local y la caché de Service Worker pueden ser depurados por el sistema operativo tras largos períodos de inactividad si la app no está instalada en pantalla de inicio. Se recomienda usar la opción **Exportar progreso (JSON)** en `/progreso` periódicamente.
- La emulación de navegadores en Playwright no reemplaza completamente las pruebas físicas en dispositivos iPhone/iPad reales.
