# Dirección visual — IvamDEV

> Decisión aprobada. Fase 3 del roadmap SDD.

## Marca

| Elemento | Valor |
|----------|-------|
| Nombre comercial | **IvamDEV** |
| Nombre personal | Iván Aguilar |
| Dominio prod | https://ivam.dev |
| UAT | GitHub Pages (`develop`) |

**Uso en UI:** Navbar y footer muestran **IvamDEV** como marca principal; el hero mantiene el nombre completo para SEO y confianza personal.

## Tono

Paleta **tecnológica sobria** — profesional, legible, sin maximalismo ni gradientes exagerados.

Evitar: purple-on-dark genérico, glassmorphism pesado, emojis como iconografía principal, animaciones constantes.

## Temas y tokens de color

El sitio tiene tema **oscuro** (identidad de marca) y **claro**. Detalle y decisiones: `.sdd/plans/theme-light-dark.md`.

- Fuente de verdad: variables `--c-*` en `src/styles/base.css` (canales RGB), bajo `:root, [data-theme="dark"]` y `[data-theme="light"]`.
- `tailwind.config.mjs` expone cada rol como `ivam.<rol>` → `rgb(var(--c-<rol>) / <alpha-value>)`. Los componentes usan **solo roles**, nunca colores crudos (`text-white`, `cyan-300`, hex).
- Tema inicial: elección guardada (`localStorage.theme`) → preferencia del sistema → oscuro. Lo resuelve un script inline en `MainLayout.astro` antes del primer pintado. Selector: `ThemeToggle.astro` en la navbar.
- El visor de la galería queda oscuro en ambos temas (`data-theme="dark"` fijo en el `<dialog>`).

| Rol | Uso | Oscuro | Claro |
|---|---|---|---|
| `bg` | Lienzo | `#0b0f14` | `#f5f7fa` |
| `surface` | Cards, nav, controles | `#141a22` | `#ffffff` |
| `border` | Bordes, separadores | `#1e293b` | `#d5dde7` |
| `heading` | Titulares, marca | `#ffffff` | `#0b1220` |
| `text` | Cuerpo | `#e2e8f0` | `#1e293b` |
| `muted` | Texto secundario | `#94a3b8` | `#4f5d70` |
| `accent` | Enlaces, activo, foco | `#06b6d4` | `#0e7490` |
| `accent-hover` | Hover de enlaces | `#67e8f9` | `#155e75` |
| `accent-2` | Acento secundario | `#3b82f6` | `#1d4ed8` |
| `action` / `action-hover` | Botón primario | `#0e7490` / `#0891b2` | `#0e7490` / `#155e75` |
| `glow` | Color de sombras | cian | slate |

Variables no expuestas a Tailwind (usadas en `base.css`): `--tag-*` (chips), `--gradient-from/to` (titulares), `--grid-line` (cuadrícula del fondo).

Reglas: en tema claro el cian de marca se oscurece (`#06b6d4` no alcanza AA sobre blanco); en oscuro el hover aclara y en claro oscurece. Todo par de texto cumple WCAG AA en ambos temas.

Gradientes: solo en titulares de sección, cyan → blue suave (no purple).

## Tipografía

- **Display / marca:** fuente geométrica técnica (ej. `Outfit` o `Plus Jakarta Sans`)
- **Cuerpo:** sans legible (ej. `Inter` o `Source Sans 3`)
- Self-hosted vía `@fontsource` o archivos en `public/fonts/`
- `font-display: swap`

## Componentes clave (fase 3)

- Tech stack: SVG (Simple Icons), no emojis
- Proyectos: cards sin link roto; badge "Próximamente" si no hay URL
- **Hero (split editorial):** contenido izq. (eyebrow, saludo con nombre en acento, `heroSummary`, meta, CTAs) / avatar der. circular con borde cyan; redes bajo el marco centradas; fondo cuadriculado global en `body`
- Timeline: una entrada Wedox (BUPLAT como contexto de producto)

## Accesibilidad

- Contraste AA mínimo en texto sobre `--color-surface`
- `prefers-reduced-motion`: desactivar animaciones de entrada prolongadas; sin float/bounce en hero
- Focus visible en navegación y CTAs
