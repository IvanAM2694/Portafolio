# Plan — Modo claro / oscuro

> Estado: **aprobado** el 2026-12-26 con las recomendaciones de la sección 6.
> Alcance: tema claro complementario al oscuro actual, sistema de tokens por tema y selector de tema.
> Fuera de alcance: versión en inglés, cambios de tipografía, layout o contenido.

## 1. Diagnóstico del estado actual

- Solo existe tema oscuro. No hay `darkMode` en Tailwind, ni `prefers-color-scheme`, ni selector.
- `tailwind.config.mjs` define `ivam.*` con hex fijos. Las variables `--color-*` de `src/styles/base.css` existen pero **no se usan**: cambiar de tema hoy no es posible sin refactor.
- Colores fuera del sistema de tokens (deben migrar):

| Uso actual | Ocurrencias | Problema en tema claro |
|---|---|---|
| `text-white` (titulares, marca, hover de nav, botones secundarios) | 20 | Texto blanco sobre fondo claro: invisible |
| `text-cyan-300` / `hover:text-cyan-300` | 5 | Contraste ~1,5:1 sobre blanco |
| `.tag-accent` (`bg-cyan-500/20 text-cyan-300`) | 1 clase | Ilegible |
| `.text-gradient-heading` (`cyan-400 → blue-500`) | 1 clase | ~2:1, falla AA |
| `shadow-cyan-500/*` (glow) | 4 | Halo cian sucio sobre blanco |
| Hex en `ProjectGallery.astro` (`#070b10`, `#0b0f14`, `#e2e8f0`, `#1e293b`) | 5 | Fijo a oscuro |
| `HEX_OVERRIDES` en `src/utils/techIcons.ts` (Next.js, Angular en `#E2E8F0`) | 2 | Íconos invisibles sobre blanco |
| `<meta name="theme-color" content="#0b0f14">` | 1 | Barra del navegador oscura en tema claro |
| Cuadrícula del `body` (`rgb(148 163 184 / 0.04)`) | 1 | Imperceptible en claro |

- El acento de marca `#06b6d4` tiene **2,3:1 sobre blanco**: no sirve como color de texto en tema claro. El tema claro necesita su propio acento.

## 2. Dirección

Se respeta `.sdd/design/visual-direction.md`: paleta tecnológica sobria, cian como acento principal, azul secundario moderado, gradiente solo en titulares.

- **Modo de superficie:** Experience (portafolio). El contenido lidera, el cromado se retira.
- **Tema claro:** no es una inversión del oscuro. Es un lienzo "papel técnico" frío (neutros con leve tinte slate), superficies blancas que se elevan sobre un fondo apenas gris, texto casi negro y el cian **oscurecido** (`cyan-700`) para conservar la identidad con contraste AA.
- **Regla de hover:** en oscuro el acento se **aclara** al hacer hover; en claro se **oscurece**. Mismo token semántico, distinto valor.
- **Elevación:** en oscuro se expresa con borde + glow cian sutil (actual); en claro con sombra slate suave, sin glow.

## 3. Paleta propuesta

Tokens semánticos. El tema oscuro conserva exactamente los valores actuales; solo se agregan roles que hoy están hardcodeados.

| Token | Rol | Oscuro (actual) | Claro (nuevo) |
|---|---|---|---|
| `bg` | Lienzo | `#0b0f14` | `#f5f7fa` |
| `surface` | Cards, nav, controles | `#141a22` | `#ffffff` |
| `border` | Bordes y separadores | `#1e293b` | `#d5dde7` |
| `heading` *(nuevo, reemplaza `text-white`)* | Titulares, marca | `#ffffff` | `#0b1220` |
| `text` | Texto de cuerpo | `#e2e8f0` | `#1e293b` |
| `muted` | Texto secundario | `#94a3b8` | `#4f5d70` |
| `accent` | Enlaces, nombre en hero, foco, estado activo | `#06b6d4` | `#0e7490` |
| `accent-hover` *(nuevo, reemplaza `cyan-300`)* | Hover de enlaces | `#67e8f9` | `#155e75` |
| `accent-2` | Acento secundario | `#3b82f6` | `#1d4ed8` |
| `action` *(nuevo)* | Fondo del botón primario | `#0e7490` | `#0e7490` |
| `action-hover` *(nuevo)* | Hover del botón primario | `#0891b2` | `#155e75` |
| `tag-bg` / `tag-text` / `tag-border` *(nuevos)* | Chips de tecnología | `cyan-500/20` / `#67e8f9` / `cyan-500/30` | `#ecfeff` / `#155e75` / `#a5f3fc` |
| `grid-line` *(nuevo)* | Cuadrícula del fondo | `148 163 184 / 0.04` | `15 23 42 / 0.05` |
| `glow` *(nuevo)* | Sombra de hover | `cyan-500 / 0.10–0.30` | `15 23 42 / 0.08` |

Gradiente de titulares: oscuro `#22d3ee → #3b82f6` (actual); claro `#0e7490 → #1d4ed8`.

### Contraste verificado (WCAG 2.2 AA)

Calculado con la fórmula de luminancia relativa de WCAG.

| Par | Oscuro | Claro | Mínimo |
|---|---|---|---|
| `heading` / `bg` | 19,22 | 17,45 | 4,5 |
| `text` / `surface` | 14,19 | 14,63 | 4,5 |
| `muted` / `bg` | 7,50 | 6,25 | 4,5 |
| `muted` / `surface` | 6,82 | 6,70 | 4,5 |
| `accent` / `bg` | 7,92 | 4,99 | 4,5 |
| `accent` / `surface` | 7,20 | 5,36 | 4,5 |
| `accent-hover` / `surface` | 12,07 | 7,27 | 4,5 |
| `accent-2` / `surface` | 4,76 | 6,70 | 4,5 |
| `tag-text` / `tag-bg` | 8,45 | 6,99 | 4,5 |
| Blanco / `action` (botón) | 5,36 | 5,36 | 4,5 |
| `accent` como anillo de foco / `bg` | 7,92 | 4,99 | 3,0 |

Todos los pares de texto pasan AA en ambos temas. Los bordes (1,2–1,4:1) son decorativos; los controles no dependen solo del borde para ser identificables.

## 4. Estrategia técnica

### Alternativas evaluadas

| | A. Tokens semánticos con variables CSS (recomendada) | B. Variantes `dark:` de Tailwind | C. Solo `prefers-color-scheme`, sin selector |
|---|---|---|---|
| Descripción | `ivam.*` apunta a `rgb(var(--c-*) / <alpha-value>)`; cada tema redefine las variables bajo `[data-theme]` | Cada clase de color se duplica (`bg-white dark:bg-ivam-bg`) | Mismos tokens de A, cambiados solo por media query |
| Ventajas | Los componentes no cambian de clases (salvo los hardcodeados); un tema nuevo es un bloque CSS; `/opacidad` sigue funcionando | Patrón conocido de Tailwind | Lo más simple; cero JS |
| Desventajas | Requiere un script inline para evitar el destello | Duplica ~100 clases; fácil olvidar una; el tema queda disperso | El visitante no puede elegir; no se puede probar un tema a voluntad |
| Complejidad | Baja–media | Media, y crece con cada componente | Baja |
| Mantenibilidad | Alta | Baja | Alta |

**Recomendación: A.** Es la única que mantiene el tema en un solo lugar y deja los componentes hablando en roles (`heading`, `muted`, `accent`) en vez de en colores.

### Mecanismo

1. **Variables por tema** en `base.css`, en formato de canales RGB (`--c-bg: 11 15 20;`) para que `bg-ivam-bg/80` siga funcionando:
   - `:root, [data-theme="dark"] { … }` — valores actuales.
   - `[data-theme="light"] { … }` — paleta clara.
   - `color-scheme: dark` / `light` en cada bloque (scrollbars y controles nativos).
2. **Tailwind:** `ivam.<token>: 'rgb(var(--c-<token>) / <alpha-value>)'`. No se activa `darkMode`.
3. **Resolución del tema inicial** con un script inline en `<head>` de `MainLayout.astro`, antes de los estilos, para evitar el destello de tema incorrecto:
   `localStorage('theme')` si existe → si no, `prefers-color-scheme` → si no, `dark`.
4. **Selector:** botón en `Navbar.astro` (escritorio, junto a los enlaces; móvil, dentro del menú o junto al botón de menú).
   - Dos estados (claro/oscuro). Ícono sol/luna SVG, objetivo táctil de 48 px como el resto de la nav.
   - `aria-label` que nombra la acción ("Cambiar a tema claro" / "Cambiar a tema oscuro"), igual que el botón de menú. Se descartó `aria-pressed`: combinado con una etiqueta que cambia, el lector anuncia un estado contradictorio.
   - Al hacer clic: cambia `data-theme`, guarda en `localStorage`. Si el visitante nunca eligió, el sitio sigue el cambio de tema del sistema en vivo.
   - Transición de color de 150–200 ms en `background-color`/`color`, desactivada con `prefers-reduced-motion`.
5. **`theme-color`:** dos `<meta>` con `media="(prefers-color-scheme: …)"`, y el script actualiza el valor cuando el visitante elige manualmente.
6. **Íconos de tecnología** con marca negra (Next.js, Angular): `fill="currentColor"` + `text-ivam-text` en lugar de `#E2E8F0` fijo.

## 5. Plan de implementación

Rama: `feature/theme-light-dark` desde `develop` actualizada. Cada unidad es un commit que deja el sitio funcionando.

| # | Unidad de trabajo | Archivos | Verificación |
|---|---|---|---|
| 1 | Tokens por variables CSS; tema oscuro sin cambio visual | `base.css`, `tailwind.config.mjs` | Capturas antes/después del tema oscuro idénticas; `npm run build` |
| 2 | Migrar colores hardcodeados a tokens (`text-white`, `cyan-300`, `.tag-accent`, `.btn-*`, `.card-surface`, gradiente, glow, galería, íconos) | `base.css`, componentes en `src/components/`, `techIcons.ts` | Tema oscuro sigue idéntico; búsqueda de `text-white`, `cyan-`, hex en componentes sin resultados |
| 3 | Paleta clara + script inicial + selector + `theme-color` | `base.css`, `MainLayout.astro`, `Navbar.astro` | Ambos temas en escritorio y móvil; sin destello al recargar; persistencia; teclado y lector de pantalla |
| 4 | Validación | — | Contraste recalculado, `impeccable detect`, revisión con la skill `ux-ui-review` en ambos temas, `npm run build` |
| 5 | Documentación | `.sdd/design/visual-direction.md` | Tokens de ambos temas y reglas registrados |

Estimación: 150–250 líneas cambiadas, un PR revisable.

> Ejecución: las unidades 1 y 2 se entregaron en un solo commit, porque `base.css` mezclaba tokens y clases de componentes; la paridad del tema oscuro se verificó sobre el conjunto.

### Riesgos

- **Destello de tema incorrecto** si el script no es inline y bloqueante → mitigado con script en `<head>` antes del CSS.
- **Regresión en el tema oscuro** al migrar tokens → unidades 1 y 2 exigen paridad visual del oscuro antes de introducir el claro.
- **Capturas de proyectos** son de interfaces oscuras y claras mezcladas; en tema claro pueden verse pesadas dentro de las cards → validar en la unidad 4.
- **Imagen OG** no se ve afectada (es estática).

## 6. Decisiones tomadas

1. **Tema por defecto:** sigue la preferencia del sistema; sin preferencia, oscuro. La elección manual se guarda y prevalece.
2. **Visor de galería (lightbox):** oscuro en ambos temas (`data-theme="dark"` fijo en el `<dialog>`).
3. **Selector en móvil:** visible junto al botón de menú.
