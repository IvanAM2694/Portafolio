---
name: IvamDEV
description: Portafolio de Iván Aguilar, líder técnico y full stack developer. Sobrio, técnico, con la evidencia por delante.
colors:
  ink-canvas: "#0b0f14"
  ink-surface: "#141a22"
  ink-rule: "#1e293b"
  ink-heading: "#ffffff"
  ink-text: "#e2e8f0"
  ink-muted: "#94a3b8"
  technical-cyan: "#06b6d4"
  technical-cyan-bright: "#67e8f9"
  signal-blue: "#3b82f6"
  action-teal: "#0e7490"
  action-teal-lift: "#0891b2"
  paper-canvas: "#f5f7fa"
  paper-surface: "#ffffff"
  paper-rule: "#d5dde7"
  paper-heading: "#0b1220"
  paper-text: "#1e293b"
  paper-muted: "#4f5d70"
  technical-cyan-deep: "#0e7490"
  technical-cyan-deeper: "#155e75"
  signal-blue-deep: "#1d4ed8"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.25
  headline:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body-lead:
    fontFamily: "\"Source Sans 3\", system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "\"Source Sans 3\", system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Source Sans 3\", system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
rounded:
  sm: "4px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.action-teal}"
    textColor: "{colors.ink-heading}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.action-teal-lift}"
  button-secondary:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-heading}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
    height: "48px"
  button-outline:
    textColor: "{colors.ink-heading}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
    height: "48px"
  card:
    backgroundColor: "{colors.ink-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
  chip:
    textColor: "{colors.technical-cyan-bright}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
  nav-link-active:
    textColor: "{colors.technical-cyan}"
  link:
    textColor: "{colors.technical-cyan}"
    height: "48px"
  link-hover:
    textColor: "{colors.technical-cyan-bright}"
---

# Design System: IvamDEV

## Overview

**Creative North Star: "El Expediente de Ingeniería"**

El sitio es un expediente: cada tarjeta es una prueba que respalda una afirmación del perfil (un logro cuantificado, un proyecto entregado, una tecnología dominada). La evidencia lidera y el cromado se retira. Nada en la interfaz compite con el contenido: el color, la sombra y el movimiento existen para ordenar la lectura y señalar lo accionable, no para decorar.

La base es una paleta tecnológica sobria sobre una cuadrícula fina que evoca papel de ingeniería. El cian es el único acento con voz propia y se reserva para lo que importa: el nombre en el hero, los enlaces, el estado activo y el foco. Hay dos temas, oscuro (la identidad de marca) y claro, compuestos por separado: el claro no es una inversión del oscuro.

Los componentes son **precisos y responsivos**: al pasar el cursor, la tarjeta se eleva un poco, su sombra toma el tinte del tema y su borde pasa a Cian Técnico; los botones crecen levemente. Es una señal clara y breve, nunca un espectáculo. Se rechazan el púrpura genérico sobre oscuro, el glassmorphism pesado, los emojis como iconografía y las animaciones constantes (`.sdd/design/visual-direction.md`).

**Key Characteristics:**
- Evidencia primero: tarjetas de contenido, sin adornos que no informen.
- Un solo acento con voz: Cian Técnico.
- Dos temas compuestos por separado, oscuro por defecto de marca.
- Respuesta al cursor precisa: elevación leve, sombra teñida y borde cian.
- Cuadrícula de fondo como única textura.

## Colors

Neutros fríos con un leve tinte slate y un único acento cian; el azul acompaña solo en el gradiente de titulares y en la línea de tiempo.

Fuente de verdad: variables `--c-*` (canales RGB) en `src/styles/base.css`, bajo `:root, [data-theme="dark"]` y `[data-theme="light"]`. Tailwind las expone como roles `ivam.<rol>`; los componentes usan solo roles, nunca colores crudos. Los valores del frontmatter son esos mismos roles, nombrados por tema.

### Primary

- **Cian Técnico** (`technical-cyan` #06b6d4 en oscuro, `technical-cyan-deep` #0e7490 en claro): rol `accent`. Nombre en el hero, enlaces, estado activo de la navegación, borde de la tarjeta al pasar el cursor, anillo del avatar, puntos de la línea de tiempo.
- **Cian Técnico al pasar el cursor** (`technical-cyan-bright` #67e8f9 en oscuro, `technical-cyan-deeper` #155e75 en claro): rol `accent-hover`. Hover de enlaces y texto de los chips.
- **Verde Azulado de Acción** (`action-teal` #0e7490 en ambos temas; hover `action-teal-lift` #0891b2 en oscuro y `technical-cyan-deeper` #155e75 en claro): roles `action` y `action-hover`. Fondo del botón primario, con texto blanco (5,36:1).

### Secondary

- **Azul Señal** (`signal-blue` #3b82f6 en oscuro, `signal-blue-deep` #1d4ed8 en claro): rol `accent-2`. Solo como segundo extremo del gradiente de titulares y en la línea de tiempo. Uso moderado.

### Neutral

| Rol | Oscuro | Claro | Uso |
|---|---|---|---|
| `bg` | Lienzo Tinta (`ink-canvas` #0b0f14) | Lienzo Papel (`paper-canvas` #f5f7fa) | Fondo de página, con la cuadrícula encima |
| `surface` | Superficie Tinta (`ink-surface` #141a22) | Superficie Papel (`paper-surface` #ffffff) | Tarjetas, menú móvil, botón secundario |
| `border` | Regla Tinta (`ink-rule` #1e293b) | Regla Papel (`paper-rule` #d5dde7) | Bordes, separadores, insignias de lenguaje |
| `heading` | `ink-heading` #ffffff | `paper-heading` #0b1220 | Titulares, marca, títulos de tarjeta |
| `text` | `ink-text` #e2e8f0 | `paper-text` #1e293b | Texto de cuerpo |
| `muted` | `ink-muted` #94a3b8 | `paper-muted` #4f5d70 | Texto secundario, enlaces de navegación en reposo |

Variables fuera de Tailwind: `--tag-bg` / `--tag-text` / `--tag-border` (chips), `--gradient-from` / `--gradient-to` (titulares) y `--grid-line` (cuadrícula: `rgb(148 163 184 / 0.04)` en oscuro, `rgb(15 23 42 / 0.05)` en claro).

### Named Rules

**The One Voice Rule.** El Cian Técnico es el único color con voz. Si un elemento nuevo pide otro acento, la respuesta por defecto es no.

**The Darkened Cyan Rule.** En tema claro el cian se oscurece a #0e7490: el #06b6d4 de marca tiene 2,3:1 sobre blanco y no sirve como texto. Todo par de texto cumple WCAG AA en ambos temas.

**The Opposite Hover Rule.** El hover de enlaces aclara en oscuro y oscurece en claro: mismo rol (`accent-hover`), distinto valor.

## Typography

**Display Font:** Outfit (600 y 700, autoalojada con `@fontsource`), con `system-ui` de respaldo. Geométrica y técnica; solo para titulares y la marca.
**Body Font:** Source Sans 3 (400 y 600, autoalojada), con `system-ui` de respaldo. Legible y neutra para párrafos largos de experiencia.

### Hierarchy

- **Display** (Outfit 700, 1,875rem en móvil a 3,75rem en pantallas grandes, interlineado 1,25): solo el `h1` del hero.
- **Headline** (Outfit 700, 1,875rem a 2,25rem): títulos de sección, centrados, con el gradiente de titulares.
- **Title** (Outfit 600, 1,125rem a 1,25rem): cargo en la experiencia, nombre de proyecto, nombre de tecnología.
- **Body Lead** (Source Sans 3 400, 1,125rem, interlineado 1,625, medida máxima 36rem): resumen del hero.
- **Body** (Source Sans 3 400, 1rem, interlineado 1,5): descripciones y logros.
- **Label** (Source Sans 3 400, 0,75rem; las fechas de la experiencia piden 500): chips, fechas, insignias. La variante en mayúsculas con espaciado 0,2em se usa para "Sígueme" y la cabecera de la galería.

Nota: algunos textos piden peso 500 (`font-medium`), que no está cargado; el navegador cae a 400.

## Layout

- Landing de una sola columna de secciones: Inicio, Experiencia, Proyectos, Tecnologías, Contacto, con navbar fija de 64px y `scroll-mt-16` en cada sección.
- Contenedor general de 1280px (`max-w-7xl`); la línea de tiempo y el contacto usan 896px (`max-w-4xl`) para una medida de lectura cómoda.
- Márgenes laterales de 16px, 24px y 32px según el ancho; secciones con 64px de relleno vertical en móvil y 80px desde `sm`.
- Hero: grilla de 12 columnas en escritorio (texto 7, avatar 5), apilado y centrado en móvil.
- Rejillas: proyectos en 1 y 2 columnas (separación 32px); tecnologías en 2, 3 y 5 columnas (16px a 24px).
- Experiencia: una sola columna en todos los anchos, con la línea a la izquierda (revisión UX 2026-12-11).
- Puntos de quiebre estándar de Tailwind: 640, 768, 1024 y 1280px.

## Elevation & Depth

Profundidad por capas tonales: la superficie (tarjeta) se separa del lienzo por tono y por un borde de 1px. Encima hay una sombra ambiental suave y amplia; la sombra nunca es el único indicador de separación.

**Shadow Vocabulary:**
- **Ambiental** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): tarjetas y botones en reposo.
- **Ambiental teñida** (la misma geometría, teñida con el rol `glow` al 10%: cian en oscuro, slate en claro): tarjetas al pasar el cursor.
- **Ambiental teñida fuerte** (la misma geometría, rol `glow` al 30%): botón primario al pasar el cursor y anillo del avatar.

Desenfoque de fondo solo donde el contenido pasa por debajo: navbar (12px) y tarjetas (4px) sobre la cuadrícula.

**The Measured Lift Rule.** La respuesta al cursor combina tres señales y ninguna más: escala leve (1,02 en tarjetas de contenido, 1,05 en tarjetas de tecnología y botones, 1,1 en iconos de tecnología), sombra teñida con el rol `glow` y borde en Cian Técnico. No se agregan rotaciones, rebotes ni halos sin desplazamiento.

## Shapes

- Bordes suavemente redondeados (8px) en tarjetas, botones y controles.
- Píldoras (radio completo) para chips, el enlace "Enlace próximamente", los puntos de la línea de tiempo y el avatar circular.
- Esquinas casi rectas (4px) solo en la insignia de lenguaje de los proyectos.
- El visor de galería, en escritorio, usa 12px y un borde de 1px.
- Iconos SVG de trazo de 2px y 24px de caja (Heroicons de línea); los de marca son relleno sólido.

## Components

### Buttons

Contenidos y firmes: un rectángulo de 8px y 48px de alto mínimo, con relleno de 12px por 24px.
- **Primario:** fondo Verde Azulado de Acción, texto blanco y sombra ambiental. Hover: fondo más claro en oscuro y más profundo en claro, sombra teñida fuerte y escala 1,05. Uno por vista: "Descargar CV" en el hero, "Escribir un correo" en contacto.
- **Secundario:** fondo de superficie, borde, texto `heading`. Hover: fondo del color del borde y escala 1,05.
- **Outline:** transparente con borde, texto `heading`. Hover: fondo de superficie y escala 1,05.
- Foco: anillo visible del navegador sobre el color del tema.

### Chips

Etiquetas de tecnología y de fechas: píldora con relleno de 4px por 12px, texto Label, fondo y borde cian translúcidos en oscuro (`rgb(6 182 212 / 0.2)` y `/ 0.3`), y cian muy claro con texto profundo en claro (#ecfeff, #a5f3fc, #155e75). Informan; no son interactivos.

### Cards

La unidad del expediente. Superficie con 80% de opacidad sobre la cuadrícula, borde de 1px, 8px de radio y 24px de relleno (20px en la experiencia en móvil). Hover: escala 1,02 (1,05 en las tarjetas de tecnología, cuyo icono crece a 1,1), sombra teñida al 10% y borde y título en Cian Técnico. Nunca hay tarjetas dentro de tarjetas.

### Navigation

Barra fija de 64px, lienzo al 80% con desenfoque y borde inferior. Marca IvamDEV a la izquierda en Outfit 700. Enlaces en `muted`; el activo pasa a Cian Técnico en 600 con un subrayado de 2px en escritorio. En móvil: botón de tema y botón de menú de 48px; el menú se despliega sobre la superficie.

### Theme Toggle

Botón de 48px con icono de sol o luna de trazo de 2px, que muestra el tema al que cambia. Su etiqueta nombra la acción ("Cambiar a tema claro"). El cambio de colores dura 180ms y se desactiva con movimiento reducido.

### Experience Timeline (signature)

Línea vertical de 4px a la izquierda con un gradiente cian, azul y cian; puntos cian de 16px con borde del color del lienzo. El empleo actual lleva un pulso (`animate-ping`). Cada entrada es una tarjeta con chip de fechas, cargo, empresa en cian, descripción, un logro visible y el resto tras "Ver N logros más".

### Project Gallery (signature)

Visor de pantalla completa (`<dialog>`) siempre oscuro, en ambos temas (`data-theme="dark"` fijo). Escenario de capturas más oscuro que el lienzo (#070b10), controles circulares de 48px y puntos de paginación (el activo es una píldora cian de 24px).

## Do's and Don'ts

### Do:
- **Do** usar solo roles semánticos (`text-ivam-heading`, `bg-ivam-surface`, `text-ivam-accent`) en los componentes.
- **Do** verificar el contraste AA en ambos temas antes de introducir un par de colores nuevo.
- **Do** mantener 48px de objetivo táctil mínimo en todo control.
- **Do** responder al cursor con las tres señales de The Measured Lift Rule: escala leve (1,02 / 1,05 / 1,1), sombra teñida y borde en Cian Técnico (#06b6d4 / #0e7490).
- **Do** respaldar cada bloque con evidencia real (logros cuantificados, capturas reales).
- **Do** respetar `prefers-reduced-motion` en todo movimiento nuevo.

### Don't:
- **Don't** escribir colores crudos (`text-white`, `cyan-300`, hex) en los componentes.
- **Don't** usar #06b6d4 como texto en tema claro.
- **Don't** exceder esas escalas ni agregar rotaciones, rebotes o halos de color sin desplazamiento.
- **Don't** introducir un segundo acento, púrpura, glassmorphism pesado ni emojis como iconos.
- **Don't** anidar tarjetas.
- **Don't** usar gradientes fuera de los titulares de sección y la línea de tiempo.
