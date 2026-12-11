# Plan — Actualización del portafolio según CV v3

> Estado: **implementado** (2026-12-11). Decisiones D1 a D9 aprobadas; D1: CV regenerado desde el DOCX con `ivam.dev`; D2: LinkedIn del CV.
> Fuente: `D:\IvanAguilar\CV\CV_IVAN_AGUILAR_2026_v3.docx` (última edición 2026-12-04 17:46).
> Al aprobarse, las decisiones se trasladan a `.sdd/specs/content-seo.md`.

## 1. Objetivo

Alinear el contenido del portafolio (hero, experiencia, tecnologías, proyectos, SEO y CV
descargable) con el CV v3, que refleja el perfil actual: liderazgo técnico, full stack
.NET/React, cloud GCP/AWS, Azure DevOps e IA aplicada.

## 2. Diagnóstico: portafolio actual vs CV v3

| Área | Portafolio hoy | CV v3 | Ubicación |
|------|----------------|-------|-----------|
| Cargo | `Software Engineer` | Líder Técnico, Full Stack Developer (.NET, React, AI Engineer, Azure DevOps) | `userData.role`, `scripts/generate-og.mjs:37` |
| Años | 7 (`yearsExperience`), además "7" fijo en la meta description | Más de 9 años (desde jun. 2017), más de 4 en liderazgo | `userData.ts`, `MainLayout.astro:18` |
| Resumen del hero | Genérico; menciona Azure | Logros concretos: BUPLAT SaaS/PaaS (+200 clientes), liderazgo interino, serverless GCP/AWS, agentes de IA | `userData.heroSummary` |
| `bio` | Texto con "7 años" | — | `userData.bio`: **no se renderiza en ninguna parte (campo muerto)** |
| Highlights del hero | .NET, React, Azure, PostgreSQL | .NET, React, IA, Azure DevOps, GCP/AWS | `userData.heroHighlights` |
| Experis | "Despliegues en Azure" (**inexacto**: el CV indica GCP/AWS y CI/CD en Azure DevOps) | Liderazgo interino, CQRS/BFF/Dapper, serverless GCP/AWS, facturas -65 %, IA, xUnit, Cypress | `experience[0]` |
| Wedox | `Development Integration Lead`; incluye SAP ABAP | `Product Technical Lead / Development Integration Lead`; SaaS/PaaS, Kubernetes, AWS; SAP corresponde a iDO | `experience[1]` |
| WES / iDO | Descripción mínima | iDO: primer prototipo de BUPLAT y soporte SAP PI/PO | `experience[2..3]` |
| Segurindustria (jul. 2018 – dic. 2019) | **Ausente** | Viáticos -80 %, órdenes de compra -68 %, ASP.NET MVC 5, DB2, Power BI | — |
| Pyrus Studio (jun. 2017 – jul. 2018) | **Ausente** | ERP universitario en Laravel/MySQL | — |
| Tecnologías | Incluye Node.js (no está en el CV); faltan GCP, AWS, Azure DevOps, Next.js, Angular, Kubernetes, Cypress, IA | Perfil técnico por categorías | `userData.technologies`, `techIcons.ts` |
| Proyectos | Etiquetas sin PostgreSQL ni GitHub Actions | VetERP: Laravel 12, React, PostgreSQL, GitHub Actions; Peru Ancestral: pasarela de pago | `userData.projects` |
| Imagen OG | "Software Engineer · .NET · React · Laravel · Azure" fijo | — | `scripts/generate-og.mjs:37-38` |
| CV descargable | PDF antiguo ("más de 5 años", "FullStack Developer") | v3 | `public/cv-ivan-aguilar.pdf` |
| LinkedIn | `/in/ivan-hernan-aguilar-marinos-814771107` | `/in/ivan-aguilar-814771107` | `userData.linkedIn` |
| Sitio en el CV | — | `ivamlabs.com` (redirige con 301 a `ivam.dev`, el canónico) | CV (fuera del repo) |

### Hallazgos adicionales

1. **El PDF v3 está desactualizado respecto del DOCX v3.** El PDF (16:35) dice "más de 3 años en
   liderazgo" y conserva el detalle de Lambda/API Gateway/DynamoDB en Experis; el DOCX (17:46)
   dice "más de 4 años" y lo eliminó. Hay que regenerar el PDF desde el DOCX antes de publicarlo.
2. `JsonLd.astro:25` usa `addressCountry: "Trujillo - Perú"`. Schema.org espera un código ISO
   (`PE`); la ciudad va en `addressLocality`. Es un defecto preexistente.

## 3. Alcance

**Incluido:** datos de `userData.ts`, viñetas de logros en la experiencia, íconos de las nuevas
tecnologías, textos de SEO/OG, PDF del CV y actualización de la spec.

**Excluido (salvo aprobación):** sección nueva de formación/certificaciones, rediseño visual y
cambios en el despliegue.

## 4. Decisiones pendientes

| # | Decisión | Recomendación |
|---|----------|---------------|
| D1 | Origen del CV publicado | Regenerar el PDF desde el DOCX v3 y cambiar `ivamlabs.com` por `ivam.dev` en el CV |
| D2 | URL de LinkedIn | Usar la del CV si es el slug vigente (verificarlo en el perfil) |
| D3 | `role` (hero, meta, JSON-LD, OG) | `Líder Técnico · Full Stack .NET & React` |
| D4 | Presentación de la experiencia | `description` breve + `highlights?: string[]` opcional con 2 a 4 logros cuantificados |
| D5 | Agregar Segurindustria y Pyrus Studio | Sí: sostienen los "9+ años" y aportan métricas (-80 %, -68 %) |
| D6 | Sección Tecnologías | Lista plana curada (unas 16); se descarta agrupar por categoría para no rediseñar |
| D7 | Sección de formación | No en esta iteración |
| D8 | Campo `bio` sin uso | Eliminarlo de la interfaz y de los datos |
| D9 | Corregir `addressCountry` del JSON-LD | Sí, se corrige en el mismo commit de SEO |

Propuesta de lista de tecnologías (D6): C#, .NET, TypeScript, React, Next.js, Angular, Astro,
PHP, Laravel, PostgreSQL, SQL Server, Google Cloud, AWS, Azure, Azure DevOps, Kubernetes,
Cypress, Claude (IA). Se quitan Node.js, JavaScript (lo cubre TypeScript), TailwindCSS y Git.

Íconos verificados en el `simple-icons` instalado: Next.js, Angular, Kubernetes, Google Cloud,
Cypress, Claude y GitHub Actions están disponibles. **AWS y Azure DevOps no**: requieren SVG
propio en `customTechIcons.ts` (regla `.cursor/rules/tech-icons.mdc`), tomado del recurso
oficial de cada marca.

## 5. Plan de implementación

Rama `feature/cv-v3-content` desde `develop` actualizada. Un commit (Conventional Commits) por
unidad de trabajo; cada uno deja el build en verde.

| WU | Commit | Cambios | Archivos |
|----|--------|---------|----------|
| 1 | `feat(experience): add highlights to experience entries` | `highlights?: string[]` en `Experience`; lista renderizada en la tarjeta | `userData.ts`, `ExperienceSection.astro` |
| 2 | `content(experience): align work history with CV v3` | Reescritura de las 4 entradas y alta de Segurindustria y Pyrus Studio | `userData.ts` |
| 3 | `content(profile): update role, summary and experience years` | `role`, `heroSummary`, `heroHighlights`, `yearsExperience: 9`; meta description derivada de `yearsExperience`; texto OG; se elimina `bio` | `userData.ts`, `MainLayout.astro`, `generate-og.mjs` |
| 4 | `feat(tech): refresh technology stack and icons` | Nueva lista, mapeo de Simple Icons y SVG propio para AWS y Azure DevOps | `userData.ts`, `techIcons.ts`, `customTechIcons.ts` |
| 5 | `content(projects): update project technologies` | Etiquetas de VetERP y Peru Ancestral | `userData.ts` |
| 6 | `fix(seo): use ISO country code in Person schema` | `addressCountry: "PE"`, `addressLocality: "Trujillo"` | `JsonLd.astro` |
| 7 | `content(cv): publish CV v3` | Reemplazo del PDF (bloqueado por D1) | `public/cv-ivan-aguilar.pdf` |
| 8 | `docs(spec): record CV v3 content decisions` | Actualización de la spec y cierre de este plan | `.sdd/specs/content-seo.md` |

Dependencias: WU2 depende de WU1. WU7 depende de que se regenere el PDF. El resto es independiente.

## 6. Criterios de aceptación

- El cargo, los años, la experiencia (6 entradas), las tecnologías y los proyectos coinciden con el CV v3; ningún texto menciona "7 años".
- Las tarjetas de experiencia muestran los logros sin desbordarse en 375 px ni en desktop.
- Todas las tecnologías tienen ícono (no queda ninguna con el ícono de respaldo).
- El PDF publicado es la versión regenerada desde el DOCX v3.
- La meta description, `og-social.jpg` y el JSON-LD reflejan el nuevo cargo; el JSON-LD es válido.
- `npm run verify` (build de prod, `verify-static` y Lighthouse CI) pasa sin regresión del presupuesto de `.sdd/specs/performance-budget.md`.

## 7. Validación

1. `npx astro check` (tipos).
2. `npm run verify`.
3. Revisión visual con `npm run preview:prod` en desktop y en 375 px: hero, línea de tiempo y tecnologías.
4. Descarga del CV desde el botón del hero y comprobación de su contenido.

## 8. Riesgos

| Riesgo | Mitigación |
|--------|------------|
| Línea de tiempo larga con 6 entradas | Máximo 4 logros por entrada; revisión visual en móvil |
| Publicar métricas y nombres de clientes (Real Plaza, Asofarma) | Ya figuran en el CV público; confirmar que no haya restricción contractual |
| SVG de marcas (AWS, Azure DevOps) | Usar los recursos oficiales de cada marca |
| Divergencia futura entre el CV y el portafolio | Registrar en la spec que el CV v3 es la fuente de contenido |
