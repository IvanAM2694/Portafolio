# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Reclutadores de TI** (empresas en Perú y extranjeras con trabajo remoto). Suelen abrir el enlace desde LinkedIn en el móvil, con poco tiempo. Necesitan entender en segundos quién es, qué seniority tiene y cómo descargar el CV o escribirle. Tienen conocimiento técnico medio: reconocen .NET o React, pero no CQRS o BFF.
- **Engineering managers y líderes técnicos** que evalúan candidatos para roles de líder técnico o full stack, sobre todo con foco .NET. Revisan en escritorio y con más paciencia: experiencia, logros, stack y proyectos.
- **Clientes de proyectos freelance** (empresas o profesionales que necesitan un sitio o un sistema). Buscan evidencia de proyectos entregados y una forma directa de contacto.

Las dos primeras personas se propusieron en la revisión UX del 2026-12-11 (`.sdd/reviews/ux-ui-review-2026-12-11.md`) y el usuario confirmó el público el 2026-12-26. No se han validado con datos de uso.

## Product Purpose

Portafolio profesional de Iván Aguilar (marca IvamDEV) para conseguir **empleo** (líder técnico o full stack) y **proyectos freelance**. Éxito: el visitante entiende el perfil y su seniority, encuentra evidencia que lo respalda y contacta por correo o LinkedIn, o descarga el CV.

## Positioning

Un perfil que combina cuatro cosas que pocos candidatos reúnen a la vez, y que deben sentirse en todo el sitio:

1. **Profundidad backend .NET:** arquitectura, APIs REST, microservicios y serverless en GCP y AWS.
2. **Liderazgo técnico de producto:** llevó BUPLAT (BPMS de Wedox) a sus versiones SaaS y PaaS y lideró equipos con Scrum y Kanban.
3. **IA aplicada a la entrega:** agentes y skills reutilizables por el equipo que aceleran el trabajo.
4. **Full stack de punta a punta:** del modelo de datos a la interfaz, con CI/CD y pruebas.

## Operating Context

- Llegada principal desde LinkedIn o desde un enlace compartido en un proceso de selección; el móvil es un caso frecuente.
- Mercado: Perú y remoto internacional. El sitio está hoy solo en español; una versión en inglés es una necesidad prevista para el mercado internacional (sin decidir aún).
- El CV (`public/cv-ivan-aguilar.pdf`) suele revisarse junto al sitio. El CV v3 es la fuente del contenido profesional: cualquier cambio de perfil, experiencia o stack se hace primero en el CV (`.sdd/specs/content-seo.md`).

## Capabilities and Constraints

- Landing de una sola página: Inicio, Experiencia, Proyectos, Tecnologías, Contacto. Galería de capturas por proyecto, descarga de CV, contacto por correo (`mailto:`, acción principal) y LinkedIn (secundaria). GitHub aparece en el hero y el footer, no como canal de contacto.
- Tema claro y oscuro: sigue la preferencia del sistema; sin preferencia, oscuro.
- Sitio estático con Astro y Tailwind: sin backend, formularios ni sesión. Contenido en `src/data/userData.ts`.
- Entornos: UAT en GitHub Pages (`develop`, base `/Portafolio`) y producción en VPS (`main`, https://ivam.dev).
- Experiencia: máximo 4 logros por entrada, solo el primero visible ("Ver N logros más").
- Sin decidir: versión en inglés; demos o repositorios públicos de VetERP y Peru Ancestral.

## Brand Commitments

- Marca comercial **IvamDEV**; nombre personal **Iván Aguilar**. La navbar y el footer muestran la marca; el hero, el nombre completo (SEO y confianza personal).
- Dominio de producción: https://ivam.dev.
- Cargo: **Líder Técnico · Full Stack Developer**. El stack va en el resumen, no en el cargo.
- Tono profesional y sobrio, en español neutro. Dirección visual aprobada en `.sdd/design/visual-direction.md`.

## Evidence on Hand

- Experiencia con logros cuantificados (`src/data/userData.ts`): por ejemplo, 65% menos de tiempo en la emisión de facturas (Experis / Real Plaza) y más de 200 clientes nuevos en el primer trimestre de la versión SaaS de BUPLAT (Wedox).
- Proyectos con capturas reales en `src/assets/projects/`: VetERP (10 capturas), Centro Neurológico Integral (10 capturas, sitio público https://centroneurologicointegral.com/) y Peru Ancestral (sin capturas).
- Foto del autor (`src/assets/ivan-aguilar.webp`) e imagen social (`src/assets/og-social.jpg`).
- **No hay** testimonios, casos de estudio, prensa ni métricas de clientes freelance. No inventarlos.

## Product Principles

1. **Seniority en segundos:** cargo, años y diferencial visibles sin hacer scroll, también en el móvil.
2. **Toda afirmación con evidencia:** logros cuantificados y proyectos reales, nunca afirmaciones sin respaldo.
3. **Un solo camino para contactar:** correo como acción principal y LinkedIn como alternativa, siempre a mano.
4. **El CV manda:** el sitio refleja el CV vigente, sin contradicciones.
5. **Legible para quien no es técnico:** la profundidad técnica está disponible para el manager sin perder a la reclutadora.

## Accessibility & Inclusion

- WCAG 2.2 AA: contraste AA en todo par de texto, en ambos temas.
- Foco visible, navegación por teclado y objetivos táctiles de al menos 48 px.
- Respeto de `prefers-reduced-motion`.
