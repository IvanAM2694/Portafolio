# Plan — Proyecto RetailTour3D en la sección Proyectos

> Estado: **implementado** el 2026-12-30 (resultado en la sección 7); aprobado el 2026-12-29 con las decisiones de la sección 2. Ejecutado con workers de Orca (Grok), orquestados y auditados por Claude.
> Alcance: agregar la demo RetailTour3D (recorrido 3D y video 360 de tiendas para comercializar espacios publicitarios) como proyecto del portafolio, en español e inglés, con galería de capturas y enlace a la demo.
> Fuera de alcance: cambios de diseño de la sección Proyectos, cambios en el repositorio RetailTour3D, cambios en los CV.

## 1. Contexto verificado

| Dato | Valor | Fuente |
|---|---|---|
| Repositorio | `IvanAM2694/RetailTour3D`, **privado** | `gh repo view` |
| Demo en vivo | `https://retailtour3d.ivamlabs.com` (HTTP 200, `noindex`) | `curl`, `RetailTour3D/deploy.md` |
| Rutas | `/` (mapa de tiendas), `/tienda/miraflores` (3D), `/tienda/surco` (video 360 YouTube), `/tienda/san-isidro` (video 360 propio) | `RetailTour3D/src/pages`, `src/data/stores.ts` |
| Stack | Astro 7, React 19, TypeScript, Three.js, React Three Fiber, drei, Leaflet + OpenStreetMap, glTF/GLB, Bun | `RetailTour3D/README.md` |
| Qué demuestra | Mapa de tiendas → tienda en 3D → clic en un espacio (ficha con medidas, precio y disponibilidad) → probar el diseño propio subiendo una imagen → consulta por WhatsApp; recorridos en video 360 con espacios marcados | `RetailTour3D/docs/guia-paso-a-paso.md` |
| Datos de la demo | Ficticios | Guía, sección 1 |

## 2. Decisiones

| # | Decisión | Motivo |
|---|---|---|
| D1 | Enlace a la demo `https://retailtour3d.ivamlabs.com` (el botón usa la etiqueta común de la sección, "Ver Proyecto" / "View Project"); sin enlace a GitHub | El repo es privado (decisión del usuario) |
| D2 | **Capturas nuevas** de la demo en vivo a 1440x900, en WebP | Las de `RetailTour3D/docs/img` son de 800x500 o menos y se verían borrosas en el visor (decisión del usuario) |
| D3 | Posición: **segundo**, después de VetERP | Decisión del usuario |
| D4 | Se agrega sin pasar antes por el CV | La regla de `.sdd/specs/content-seo.md` (el CV manda) cede ante la instrucción explícita del usuario (precedencia 1). Queda registrado en la tabla de proyectos de esa spec como pendiente de reflejar en los CV |
| D5 | `language: "TypeScript"` | Lenguaje dominante del código (React + Three.js sobre Astro) |

## 3. Diseño del cambio

Sin cambios de componentes: `ProjectSource` (`src/data/userData.ts`) ya admite `link`, `technologies`, `language` y `gallery`, y `ProjectGallery.astro` optimiza las capturas a WebP de 1440 px en el build.

- **Capturas** en `src/assets/projects/`, prefijo `retailtour3d-`:
  1. `retailtour3d-mapa.webp` — portada con el mapa de tiendas.
  2. `retailtour3d-vista-general.webp` — tienda Miraflores en 3D, vista general con espacios marcados.
  3. `retailtour3d-ficha-espacio.webp` — ficha de un espacio (medidas, precio, disponibilidad).
  4. `retailtour3d-recorrido-guiado.webp` — recorrido guiado parada por parada.
  5. `retailtour3d-simular-marca.webp` — diseño de ejemplo aplicado sobre un espacio imprimible.
  6. `retailtour3d-video-360.webp` — tienda San Isidro en video 360 con espacios marcados.
- **Datos**: nueva entrada en `projects` (índice 1) con `description` y `alt` en `es` y `en`.
- **Documentación**: fila en la tabla "Proyectos" de `.sdd/specs/content-seo.md`.

## 4. Tareas (workers Grok)

| Tarea | Worker | Entregable | Depende de |
|---|---|---|---|
| T1. Capturas | Grok | 6 WebP en `src/assets/projects/` (1440x900, sin datos personales, sin UI del navegador) | — |
| T2. Integración | Grok | Entrada en `userData.ts`, fila en `content-seo.md`, build de prod y `verify:static` en verde | T1 auditada |

T2 empieza solo después de auditar T1 (las capturas condicionan los `alt`).

## 5. Criterios de aceptación

- La tarjeta RetailTour3D aparece en segundo lugar en `/` y en `/en/`, con descripción, tecnologías, botón Galería y enlace a la demo (abre en pestaña nueva con `rel="noopener noreferrer"`).
- La galería muestra las 6 capturas con `alt` descriptivo en cada idioma.
- `npm run build:prod` y `npm run verify:static` pasan sin errores ni advertencias nuevas.
- Sin cambios en componentes, estilos ni otros proyectos.

## 6. Riesgos

| Riesgo | Mitigación |
|---|---|
| WebGL no renderiza en un navegador sin GPU y la captura sale en negro | El worker verifica cada captura visualmente antes de entregarla; si falla, reporta en vez de entregar capturas vacías |
| El video 360 de Surco depende de YouTube (cookies, anuncios) | Se captura San Isidro, que usa video propio |
| Peso de las capturas | Astro las reoptimiza en el build; fuentes WebP calidad ~85 |

## 7. Resultado

| Tarea | Resultado | Evidencia |
|---|---|---|
| T1. Capturas | 6 WebP de 1440x900 (69–202 KB) capturadas de la demo en vivo con Playwright (Chromium, ANGLE D3D11), calidad 85 | Revisión visual de cada imagen: 3D y video 360 renderizados, sin pantallas negras ni overlays |
| T2. Integración | Entrada en `src/data/userData.ts` (índice 1) y fila en `.sdd/specs/content-seo.md` | `npm run build:prod` y `npm run verify:static` con código 0 (26 OK, 0 FAIL); en `dist/index.html` y `dist/en/index.html` el orden es VetERP, RetailTour3D, Peru Ancestral, CNI; enlace con `target="_blank"` y `rel="noopener noreferrer"`; 6 imágenes WebP en `/_astro/` (59–172 KB tras la optimización) con `alt` por idioma |

Verificación en navegador (Orca, `dist` servido en local): la galería recorre las 6 capturas en `/` y `/en/`, las galerías de VetERP y CNI siguen abriendo el proyecto correcto, el enlace abre la demo (HTTP 200) y no hay errores de consola. A 390 px no hay desbordamiento horizontal.

Pendiente:

- Confirmar visualmente la galería a 390 px: la captura del navegador embebido no mostró el `dialog` modal, aunque el DOM confirma que abre y navega. El componente no cambió.
- Reflejar RetailTour3D en los CV (ES y EN), según la regla de `.sdd/specs/content-seo.md`.
- `verify:lighthouse` no se ejecutó.
- Deuda previa, fuera de alcance: `.astro/types.d.ts` está versionado y cada build lo marca como modificado solo por el fin de línea.
