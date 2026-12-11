# Spec — Contenido y SEO

> Decisiones de contenido aprobadas.

## Fuente de contenido

El **CV v3** (`D:\IvanAguilar\CV\CV_IVAN_AGUILAR_2026_v3.docx`) es la fuente del contenido
profesional del sitio (aprobado 2026-12-11, plan `.sdd/plans/cv-v3-portfolio-update.md`).
Todo cambio de perfil, experiencia o stack se hace primero en el CV y luego aquí.

## Perfil

- **Cargo (`role`):** `Líder Técnico · Full Stack Developer` (título, hero, meta description, JSON-LD, imagen OG). El stack (.NET, React) va en el resumen y la descripción, no en el cargo.
- **Años:** `yearsExperience: 9` (desde jun. 2017); la meta description lo lee de `userData`
- **LinkedIn:** `https://www.linkedin.com/in/ivan-aguilar-814771107` (el del CV)
- Campo `bio` eliminado (no se renderizaba)

## Experiencia laboral

- Cada entrada: `description` breve + `highlights` opcionales (máximo 4, logros cuantificados). El primero es el más relevante: es el único visible; el resto se despliega con "Ver N logros más".
- Línea de tiempo en una sola columna en todos los viewports (revisión UX 2026-12-11).
- Seis entradas, de la más reciente a la más antigua: Experis Perú, Wedox, WES, iDO Consulting,
  Segurindustria Perú, Pyrus Studio.

### Wedox (única entrada)

- **Empresa:** Wedox
- **Cargo:** Product Technical Lead / Development Integration Lead
- **Producto:** BUPLAT — plataforma BPMS producto de Wedox; mencionar en description, no como empresa separada
- **Periodo:** 2021-05 — 2024-09

### Experis Perú

- Cliente Real Plaza (retail). Stack cloud: **GCP y AWS** (serverless), CI/CD en **Azure DevOps**; no se despliega en Azure.
- Liderazgo técnico interino del equipo.

## Contacto

- Acción principal: correo (`userData.email`, el mismo del CV) con `mailto:`; secundaria: LinkedIn. GitHub no es canal de contacto; queda en hero y footer.

## Tecnologías

Lista plana curada: C#, .NET, TypeScript, React, Next.js, Angular, Astro, PHP, Laravel,
PostgreSQL, SQL Server, Google Cloud, AWS, Azure, Azure DevOps, Kubernetes, Cypress, Claude.
AWS y Azure DevOps usan íconos propios (`customTechIcons.ts`); Next.js y Angular se pintan con
el color de texto del tema porque su color de marca es negro.

Sin sección de formación por ahora.

## Proyectos

| Proyecto | URL demo | GitHub | Estado |
|----------|----------|--------|--------|
| VetERP | Pendiente | Pendiente | Mostrar sin links externos |
| Peru Ancestral | Pendiente | Pendiente | Mostrar sin links externos |
| Centro Neurológico Integral | https://centroneurologicointegral.com/ | — | Sitio público (Astro) |

Orden de secciones en la landing: Inicio, Experiencia, Proyectos, Tecnologías, Contacto.

Proyectos C# históricos: **eliminados** del dataset (no comentados).

## SEO por entorno

| Entorno | URL | Indexación |
|---------|-----|------------|
| Prod | https://ivam.dev | `index, follow` + canonical self |
| UAT | https://ivanam2694.github.io/Portafolio/ | `noindex, follow` + canonical → prod |

UAT sigue desplegándose en GitHub Pages; no compite con prod en buscadores.

## CV descargable

- **Ubicación:** `public/cv-ivan-aguilar.pdf`
- **URL pública prod:** https://ivam.dev/cv-ivan-aguilar.pdf
- **URL UAT:** https://ivanam2694.github.io/Portafolio/cv-ivan-aguilar.pdf
- Referencia en datos: `userData.cvPath`

## Meta title (prod, target)

`Iván Aguilar — Líder Técnico · Full Stack Developer | IvamDEV` (derivado de `userData.role`)

## Fase 1 — completada

- [x] SEO: meta, OG, Twitter, canonical, JSON-LD Person/WebSite
- [x] UAT: `noindex, follow` + canonical → prod
- [x] `robots.txt` y `sitemap.xml` dinámicos
- [x] React eliminado (0 KB JS cliente pesado)
- [x] Botón Descargar CV en hero (CTA primario; secundario: Ver proyectos)
- [x] Hero split: H1 `{userData.name}`, resumen `heroSummary`, avatar LCP sin regresión
- [x] Tokens paleta IvamDEV (cyan/slate) en `base.css` + Tailwind `ivam.*`
- [x] `prefers-reduced-motion`, skip link, aria menú móvil

## Fase 2 — completada

- [x] Avatar local en `src/assets/ivan-aguilar.webp` (sin dependencia de GitHub CDN)
- [x] `<Image>` de Astro + `sharp`: WebP, `loading="eager"`, `fetchpriority="high"`, srcset responsive
- [x] OG / Twitter / JSON-LD usan URL absoluta del avatar optimizado (`src/utils/avatar.ts`)
- [x] `userData.avatar` eliminado (fuente única: assets)
- [x] Plantilla Nginx prod con cache: `/_astro/*` immutable 1y, estáticos 30d, HTML `no-cache` → `deploy/nginx/portafolio-prod-ssl.conf` (aplicada en VPS 2026-07-06)

## Fase 3 — completada

- [x] Tipografías self-hosted: **Outfit** (display) + **Source Sans 3** (cuerpo) vía `@fontsource`
- [x] OG image **1200×630** generada en build (`scripts/generate-og.mjs` → `src/assets/og-social.jpg`)
- [x] Meta `og:image:width/height/alt`; JSON-LD Person sigue con foto (avatar); OG social con tarjeta dedicada
- [x] Covers de proyectos: galería WebP real (VetERP producción y Centro Neurológico). Se abre con el botón Galería. Peru Ancestral sigue sin capturas.
- [x] Scroll spy en navbar (`IntersectionObserver`) + links DRY en `src/data/navSections.ts`
- [x] Meta title prod: `Iván Aguilar — Ingeniero de Software | IvamDEV`
- [x] Iconos tech: Simple Icons + SVG custom obligatorio si falta (regla `.cursor/rules/tech-icons.mdc`, `customTechIcons.ts`)

## Fase 4 — completada

- [x] Presupuesto de performance: `.sdd/specs/performance-budget.md`
- [x] Lighthouse local: `lighthouserc.cjs` + `npm run verify:lighthouse`
- [x] Verificación estática: `scripts/verify-static.mjs` + `npm run verify`

## Sitemap

Generado en `src/pages/sitemap.xml.ts` (una URL). `robots.txt` apunta a `/sitemap.xml`.
