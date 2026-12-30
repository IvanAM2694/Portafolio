# Spec — Contenido y SEO

> Decisiones de contenido aprobadas.

## Fuente de contenido

El **CV v3** (`D:\IvanAguilar\CV\CV_IVAN_AGUILAR_2026_v3.docx`) es la fuente del contenido
profesional del sitio en español (aprobado 2026-12-11, plan `.sdd/plans/cv-v3-portfolio-update.md`), y
el **CV en inglés** (`D:\IvanAguilar\CV\CV_EN_Ivan_Aguilar.docx`) la del sitio en inglés (plan `.sdd/plans/i18n-en.md`).
Todo cambio de perfil, experiencia o stack se hace primero en los dos CV y luego aquí.

Los dos CV deben decir lo mismo. Alineados el 2026-12-26: 4+ años de liderazgo técnico, y el logro de
AWS en Experis según la versión en inglés (Lambda en C# activadas por eventos de S3 para facturación y
procesamiento masivo del registro de unidades, con API Gateway, DynamoDB, EC2 y CloudWatch).

## Idiomas (i18n)

- Español en la raíz (`/`, idioma por defecto, URLs existentes intactas); inglés en `/en/`. Enrutado i18n nativo de Astro (`astro.config.mjs`).
- Las dos páginas renderizan el mismo `src/components/HomePage.astro`; cada componente lee `Astro.currentLocale`.
- Textos de interfaz: `src/i18n/ui.ts` (el tipo obliga a que `en` tenga las mismas claves que `es`).
- Contenido profesional: campos `Localized<T>` (`{ es, en }`) en `src/data/userData.ts`, resueltos con `getUserData(locale)`.
- Selector de idioma en la barra ("EN"/"ES"); conserva la sección visible (`#experience`, etc.).
- Las fechas usan abreviaturas propias por idioma (`ui.ts`), no `Intl`, para que el español no cambie.

## Perfil

- **Cargo (`role`):** `Líder Técnico · Full Stack Developer` / `Technical Lead · Full Stack Developer` (título, hero, meta description, JSON-LD, imagen OG). El stack (.NET, React) va en el resumen y la descripción, no en el cargo.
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
| RetailTour3D | https://retailtour3d.ivamlabs.com | Privado | Demo pública (noindex); agregado por instrucción directa, pendiente de reflejar en los CV |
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

| Idioma | Archivo | Prod |
|---|---|---|
| Español | `public/cv-ivan-aguilar.pdf` | https://ivam.dev/cv-ivan-aguilar.pdf |
| Inglés | `public/cv-ivan-aguilar-en.pdf` | https://ivam.dev/cv-ivan-aguilar-en.pdf |

- UAT: mismas rutas bajo https://ivanam2694.github.io/Portafolio/
- Referencia en datos: `userData.cvPath` (`Localized`); cada idioma descarga su CV.
- Los PDF se exportan desde los Word con Word (Guardar como PDF) para que coincidan con el `.docx`.

## Meta title (prod, target)

- ES: `Iván Aguilar — Líder Técnico · Full Stack Developer | IvamDEV`
- EN: `Iván Aguilar — Technical Lead · Full Stack Developer | IvamDEV`

Derivados de `userData.role`. La meta description sale de `ui.ts` (`meta.description`).

## SEO multilingüe

- `<html lang>`, `og:locale` (`es_PE` / `en_US`) y `og:locale:alternate` por idioma.
- Canonical propio por idioma (`https://ivam.dev/` y `https://ivam.dev/en/`), siempre a prod.
- `hreflang` `es`, `en` y `x-default` (→ español) en las dos páginas y en el sitemap.
- JSON-LD con `inLanguage`; cargo y nombre alternativo del sitio traducidos.
- Imagen OG por idioma: `og-social.jpg` y `og-social-en.jpg` (`scripts/generate-og.mjs`).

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

Generado en `src/pages/sitemap.xml.ts`: una URL por idioma, cada una con sus alternativas `xhtml:link` hreflang. `robots.txt` apunta a `/sitemap.xml`.
