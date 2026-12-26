# Plan — Versión en inglés (i18n)

> Estado: **implementado** el 2026-12-26 (resultado en la sección 7); aprobado con las decisiones de la sección 6.
> Alcance: versión en inglés completa del sitio con i18n de Astro, contenido en inglés derivado del CV en inglés, selector de idioma y SEO multilingüe.
> Fuera de alcance: otros idiomas, detección automática con redirección, cambios de diseño.

## 1. Comparación de los CV

Fuentes: `D:\IvanAguilar\CV\CV_IVAN_AGUILAR_2026_v3.docx` (ES, fuente aprobada del sitio) y `CV_EN_Ivan_Aguilar.docx` (EN, compartido el 2026-12-26).

La estructura y el contenido coinciden en lo esencial: mismo resumen, las mismas seis experiencias con las mismas fechas y cifras (65%, 200+, 80%, 68%), mismo stack, proyectos freelance, formación y cursos. Las diferencias:

| # | Punto | CV ES | CV EN | Impacto en el sitio |
|---|---|---|---|---|
| D1 | Años de liderazgo técnico | "más de **4** años" | "**3+** years" | El sitio (ES) dice "más de 4". Las versiones no pueden contradecirse. Wedox suma 3 años 4 meses, más el liderazgo interino en Experis. |
| D2 | AWS en Experis | Lambda en C# "activadas por eventos de S3 y de CloudWatch" | Lambda en C# "triggered by S3 events, for billing and bulk processing of the retail unit registry, using API Gateway, DynamoDB, EC2 and CloudWatch" | El EN agrega propósito y servicios que el ES no menciona; CloudWatch pasa de disparador a servicio usado. El sitio ES sigue al CV ES. |
| D3 | Idiomas | No tiene sección | "Spanish: Native · English: Basic (A2)" | El sitio no muestra idiomas. El CV ES queda sin ese dato. |
| D4 | Ubicación | "Perú" | "Peru" | Equivalente. El sitio usa "Trujillo - Perú" / "Trujillo, Peru". |
| D5 | Titular | Cargo y stack en dos líneas | Cargo y stack en una línea | Solo formato. |

D1 y D2 deben resolverse **en los CV primero** (regla de `.sdd/specs/content-seo.md`: el CV manda) y después se reflejan en ambos idiomas del sitio. D3: el sitio no tiene sección de idiomas y no se propone agregarla.

## 2. Inventario de lo que depende del idioma

| Área | Archivos | Qué cambia |
|---|---|---|
| Contenido profesional | `src/data/userData.ts` | Cargo, resumen, rótulo del hero, ubicación, descripciones y logros de experiencia, descripciones de proyectos, `alt` de las galerías |
| Textos de interfaz | `navSections.ts`, `Navbar`, `HeroSection`, `ExperienceSection`, `ProjectsSection`, `TechStackSection`, `ContactSection`, `Footer`, `ProjectGallery`, `ThemeToggle`, `SocialLinks`, `MainLayout` | Enlaces de navegación, títulos de sección, botones, "Ver N logros más", "Enlace próximamente", `aria-label`, "Saltar al contenido" |
| Fechas y duraciones | `ExperienceSection.astro` | Meses abreviados y "3 años 4 meses" escritos a mano en español; "Presente" |
| SEO y metadatos | `MainLayout.astro`, `JsonLd.astro`, `sitemap.xml.ts` | `lang`, título, descripción, `og:locale` (`es_PE` / `en_US`), canonical por idioma, `hreflang`, JSON-LD, sitemap con ambas URL |
| Imagen social | `scripts/generate-og.mjs` | El cargo está escrito en español dentro de la imagen OG: hace falta una variante en inglés |
| CV descargable | `public/cv-ivan-aguilar.pdf` | Falta el PDF en inglés |
| Verificación | `scripts/verify-static.mjs` | Solo revisa `index.html`: debe revisar también `en/index.html` |

## 3. Estrategia técnica

### Alternativas evaluadas

| | A. i18n nativo de Astro con rutas por idioma (recomendada) | B. Traducción en el cliente con JavaScript | C. Librería externa (astro-i18next, Paraglide) |
|---|---|---|---|
| Descripción | Astro genera `/` (ES) y `/en/` (EN) en el build; cada página renderiza los mismos componentes con su idioma | Una sola página que reemplaza textos al cambiar de idioma | Integración de terceros con catálogos de mensajes |
| Ventajas | HTML estático por idioma, indexable; sin dependencias nuevas; `Astro.currentLocale` y `getRelativeLocaleUrl` respetan el `base` de UAT | Simple de prototipar | Funciones avanzadas (plurales, extracción) |
| Desventajas | Duplica una página de entrada (mínima) | Google indexa solo el idioma inicial; parpadeo de idioma; peor accesibilidad | Dependencia nueva para un sitio de una página y ~40 textos |
| Complejidad | Baja–media | Baja, con deuda alta | Media |

**Recomendación: A.** Es estándar de Astro 4, sin dependencias, y cada idioma tiene su URL indexable.

### Diseño

1. **Configuración** (`astro.config.mjs`): `i18n: { defaultLocale: "es", locales: ["es", "en"], routing: { prefixDefaultLocale: false } }`. El español se queda en la raíz: no cambian las URL actuales ni su SEO.
2. **Páginas:** `src/pages/index.astro` y `src/pages/en/index.astro` renderizan un componente común `HomePage.astro` que recibe el idioma.
3. **Textos de interfaz:** diccionario tipado `src/i18n/ui.ts` (`es` y `en` con las mismas claves; TypeScript falla si falta una traducción) y un `useTranslations(lang)`.
4. **Contenido profesional:** los campos que se traducen pasan a `Localized<T> = { es: T; en: T }` dentro de `userData.ts`. Mantener ambas versiones juntas facilita comparar con los dos CV y evita que una quede desactualizada. Lo neutro (correo, enlaces, fechas, tecnologías) queda igual.
5. **Fechas:** `Intl.DateTimeFormat` por idioma para los meses; plurales de duración y "Presente / Present" desde el diccionario.
6. **Selector de idioma:** enlace en la navbar junto al selector de tema ("EN" en la versión española, "ES" en la inglesa), con `hreflang` y `aria-label` ("Read in English" / "Ver en español"). Es un enlace real, no JavaScript: funciona sin JS y lo siguen los buscadores. Conserva la sección actual (`#experience`, etc.), porque los `id` ya están en inglés y son iguales en ambos idiomas.
7. **Sin redirección automática** por idioma del navegador: en un sitio estático solo podría hacerse con JavaScript, y redirigir sorprende al visitante y a los buscadores.
8. **SEO:** `<html lang>`, `og:locale` y `og:locale:alternate`, canonical propio por idioma, `<link rel="alternate" hreflang="es|en|x-default">`, JSON-LD con `jobTitle` y descripción por idioma, sitemap con ambas URL y sus `xhtml:link`.
9. **Imagen OG:** `generate-og.mjs` genera `og-social.jpg` (ES) y `og-social-en.jpg` (EN).
10. **CV:** `cv-ivan-aguilar.pdf` (ES) y `cv-ivan-aguilar-en.pdf` (EN), con el botón de descarga apuntando al del idioma de la página.

## 4. Contenido en inglés

- **Experiencia y resumen:** se derivan del CV EN, con el mismo criterio de condensación que se usó para el sitio ES desde el CV v3 (descripción breve + hasta 4 logros, el más relevante primero).
- **Textos propios del sitio** que no están en el CV (rótulo del hero, descripciones de proyectos, `alt` de las capturas, texto de contacto, etiquetas de interfaz): los traduzco y los reviso contigo antes del merge.
- Términos técnicos y nombres propios (BUPLAT, Real Plaza, Scrum, CQRS) se mantienen.

## 5. Plan de implementación

Rama: `feature/i18n-en` desde `develop` actualizada (el PR #16 ya está fusionado). Cada unidad es un commit que deja el sitio funcionando.

| # | Unidad | Verificación |
|---|---|---|
| 1 | Configuración i18n, `HomePage.astro`, diccionario de interfaz y `useTranslations`; textos de interfaz en ES desde el diccionario | Sitio ES idéntico (comparación de capturas); build |
| 2 | `Localized<T>` en `userData.ts` con el contenido ES actual; componentes leen por idioma | Sitio ES idéntico |
| 3 | Contenido EN (CV EN + textos propios), fechas con `Intl`, página `/en/` | `/en/` completo, sin textos en español |
| 4 | Selector de idioma, SEO multilingüe, sitemap, imagen OG EN, CV EN | `hreflang` y canonical correctos en UAT (`/Portafolio/` y `/Portafolio/en/`) y en prod (`/` y `/en/`); enlaces del selector |
| 5 | Validación y documentación | `verify-static` ampliado a `/en/`, revisión con `ux-ui-review` en ambos idiomas, actualización de `content-seo.md`, `PRODUCT.md` y `AGENTS.md` si aplica |

Estimación: 400–600 líneas cambiadas (la mitad es contenido traducido). Cabe en un PR revisable.

### Riesgos

- **Contenido desalineado entre idiomas** → `Localized<T>` obliga a definir ambos; la verificación compara la cantidad de experiencias y logros por idioma.
- **Rutas con `base` en UAT** (`/Portafolio`) → usar `getRelativeLocaleUrl` y `publicAsset`, nunca rutas escritas a mano; verificar en build UAT y prod.
- **Textos largos en inglés o español** que rompan la navbar en móvil → revisar a 320 y 375 px.

## 6. Decisiones tomadas

1. **D1:** **4+ años** de liderazgo técnico. El CV EN ("3+") debe corregirse; el sitio usa 4+ en ambos idiomas.
2. **D2:** la versión correcta del logro de AWS en Experis es la del **CV EN** (Lambda en C# disparadas por eventos de S3, para facturación y procesamiento masivo del registro de unidades, con API Gateway, DynamoDB, EC2 y CloudWatch). El CV ES y el sitio ES se alinean a ella.
3. **CV en PDF:** el usuario comparte el Word y el PDF en inglés, y pide mantener ambos CV iguales y corregidos.

## 7. Resultado

- **CV:** corregidos los dos Word y reexportados a PDF con Word (2 páginas cada uno, se guardó copia `*_backup_2026-12-26` antes de editar): EN "3+" → "4+ years"; ES con el logro de AWS de Experis igual al EN. Copiados a `public/cv-ivan-aguilar.pdf` y `public/cv-ivan-aguilar-en.pdf`.
- **Desviaciones del plan:**
  - Fechas con abreviaturas propias por idioma en `ui.ts`, no `Intl`: `Intl` cambiaría "Ene 2020" en el sitio ES.
  - La marca de empleo actual pasa de `"Presente"` a la constante `PRESENT = "present"`, ya que el texto visible ahora depende del idioma.
  - Las cinco unidades quedaron en un solo conjunto de cambios: cada componente cambiaba a la vez la lectura de textos y la de datos, y separarlas obligaba a tocar los mismos archivos dos veces.
- **Corrección adicional (necesaria para el selector):** `scroll-behavior: smooth` en `html` hacía que una URL con `#seccion` se quedara arriba al cargar (Chromium inicia un scroll suave que la carga interrumpe). Ya pasaba en `develop` con enlaces directos. Ahora el scroll suave se activa después de `load` (`html[data-smooth-scroll]`, puesto por `Navbar.astro`).
- **Verificación:** build UAT y prod; `verify-static` (ampliado a `/en/`) en verde; texto visible del sitio ES comparado con un build de `develop` (solo cambian hreflang, `og:locale:alternate`, el selector "EN" y el logro D2); `/en/` sin textos en español; galería, selector de tema y duraciones traducidos; el selector de idioma conserva la sección.
- **Sin verificar:** la animación del scroll suave al hacer clic (el pane del navegador estaba oculto y no pinta); revisión `ux-ui-review` completa con persona en ambos idiomas.
