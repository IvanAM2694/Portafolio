# Revisión UX/UI: portafolio IvamDEV (landing completa)

## Resumen

- **Veredicto**: listo con correcciones. No hay bloqueos: las tareas principales (entender el perfil, descargar el CV, contactar) se completan; las fricciones están en la longitud de la experiencia, el canal de contacto y la línea de tiempo en escritorio.
- **Hallazgos**: 0 Crítico, 0 Alto, 3 Medio, 1 Bajo; 4 mejoras.
- **Tareas**: 4 éxito, 2 éxito con dificultad, 0 fallo.
- **Los tres problemas que más afectan a la persona**:
  1. En móvil, la experiencia ocupa la mitad de la página y aleja los proyectos y el contacto.
  2. No hay correo de contacto en el sitio; solo LinkedIn y GitHub.
  3. En escritorio, la línea de tiempo en zigzag deja media pantalla vacía y alarga el recorrido.

## Estado de las correcciones

Aplicadas el 2026-12-11 en `feature/hero-full-stack-summary` y verificadas en el build de prod (375, 1440 y 320 px, `npm run verify`):

| Hallazgo | Estado | Resultado medido |
| --- | --- | --- |
| Experiencia larga en móvil | Corregido | 1 logro visible y el resto en "Ver N logros más"; sangría y relleno menores en móvil. Sección de 4 020 a 3 243 px; Experis de 1 036 a 677 px. |
| Sin correo de contacto | Corregido | "Escribir un correo" (`mailto:`) como acción principal, LinkedIn secundaria y el correo visible. GitHub sigue en hero y footer. |
| Zigzag en escritorio | Corregido | Una columna (máx. 4xl) con la línea a la izquierda. |
| Espacio antes del punto | Corregido | `h1`: "Hola, soy Iván Aguilar." |
| Mejora 4 (línea meta) | Aplicada | Incluye Laravel y Angular. |

Mejoras 1 a 3 pendientes.

## Configuración

| Elemento | Valor |
| --- | --- |
| Entorno y URL | Build de prod local (`npm run build:prod` + `astro preview`), `http://localhost:4321/`, rama `feature/hero-full-stack-summary` |
| Herramienta de navegador | Navegador integrado de Claude (Chromium), emulación de viewport |
| Viewports | 375x812 (móvil), 1440x900 (escritorio), 320x640 (reflow) |
| Idioma y preferencias | `es`, tema oscuro del sitio, sin movimiento reducido |
| Cuentas y datos de prueba | No aplica: sitio estático sin formularios ni sesión |
| Fecha | 2026-12-11 |

## Persona y tareas

El proyecto no documenta personas. Se usaron dos personas **propuestas** a partir del objetivo del portafolio (conseguir oportunidades laborales); no fueron validadas con datos reales.

| Persona | Contexto | Experiencia | Paciencia |
| --- | --- | --- | --- |
| P1, reclutadora de TI | Abre el enlace desde LinkedIn en el móvil, entre reuniones | Digital alta, técnica media (reconoce .NET y React, no CQRS ni BFF) | Baja: 2 retrocesos |
| P2, engineering manager | Escritorio, evalúa candidatos para un rol de líder .NET | Técnica alta | Media: 4 retrocesos |

| # | Persona | Tarea | Criterio de éxito |
| --- | --- | --- | --- |
| T1 | P1 | Entender quién es y qué seniority tiene | Identifica cargo y años sin hacer scroll |
| T2 | P1 | Descargar el CV | Encuentra el botón y obtiene el PDF |
| T3 | P1 | Contactarlo | Encuentra un canal directo |
| T4 | P2 | Evaluar liderazgo y cloud en la experiencia | Encuentra liderazgo, cloud y logros cuantificados |
| T5 | P2 | Ver trabajo real | Abre evidencia visual o un sitio en producción |
| T6 | P2 | Confirmar el stack | Ve las tecnologías principales |

## Primera impresión

P1 (375 px): "Es el portafolio de Iván Aguilar, líder técnico full stack. Tiene más de 9 años. Puedo descargar su CV." El primer viewport comunica nombre, cargo, años y el CTA principal, que es lo que el sitio pretende.

## Resultado por tarea

| Tarea | Resultado | Fricción principal |
| --- | --- | --- |
| T1 | Éxito | Ninguna relevante. El resumen ocupa 8 líneas centradas (ver Mejoras). |
| T2 | Éxito | Ninguna. El enlace responde 200 `application/pdf` (80 773 bytes); no se descargó el archivo. |
| T3 | Éxito con dificultad | Menú, Contacto: solo LinkedIn y GitHub. "Quería mandarle un correo; tendría que abrir el PDF para encontrarlo." |
| T4 | Éxito con dificultad | Contenido completo y cuantificado, pero el zigzag obliga a mucho scroll con media pantalla vacía. |
| T5 | Éxito | La galería de VetERP abre, navega con flechas, cierra con Escape y devuelve el foco. "Galería" es poco visible. |
| T6 | Éxito | 18 tecnologías con ícono, legibles. |

## Hallazgos

### [Medio] La experiencia ocupa la mitad de la página en móvil

- **Ubicación**: `#experience`, 375x812.
- **Observación (persona P1)**: "Sigo bajando y sigue la experiencia. Quería ver proyectos y contactarlo."
- **Diagnóstico (experto)**: la sección mide 4 020 px de 8 062 px totales. Las tarjetas de Experis (1 036 px) y Wedox (993 px) muestran 4 viñetas largas cada una; son unas 5 pantallas de scroll antes de llegar a Proyectos.
- **Heurística o criterio**: H8 diseño estético y minimalista; UI responsive.
- **Impacto**: P1 puede abandonar antes de ver proyectos y contacto. Frecuente: la mayoría de visitas desde LinkedIn son móviles.
- **Evidencia**: medición de alturas con `getBoundingClientRect` a 375 px, reproducida dos veces.
- **Corrección sugerida**: en móvil, mostrar 2 viñetas por entrada y el resto en un `<details>` "Ver más logros"; o acortar las viñetas de Experis y Wedox a una línea cada una.

### [Medio] El sitio no ofrece correo de contacto

- **Ubicación**: `#contact`, todos los viewports.
- **Observación (persona P1)**: "Me dice 'Contáctame por LinkedIn o GitHub'. GitHub no es para escribirle a alguien."
- **Diagnóstico (experto)**: los únicos canales son LinkedIn y GitHub. El correo solo existe dentro del PDF. GitHub no es un canal de contacto para una reclutadora.
- **Heurística o criterio**: H2 coincidencia con el mundo real; H7 eficiencia de uso.
- **Impacto**: añade pasos (abrir el PDF, copiar el correo) o fuerza LinkedIn a quien no quiere usarlo.
- **Evidencia**: sección Contacto a 375 y 1440 px.
- **Corrección sugerida**: botón "Escribir un correo" (`mailto:`) como acción principal y LinkedIn como secundaria; texto "Escríbeme por correo o LinkedIn". El correo ya es público en el CV descargable. Requiere decisión del dueño.

### [Medio] La línea de tiempo en zigzag desperdicia la mitad del ancho en escritorio

- **Ubicación**: `#experience`, 1440x900.
- **Observación (persona P2)**: "Leo una columna angosta a la izquierda, luego bajo una pantalla vacía hasta la siguiente tarjeta a la derecha."
- **Diagnóstico (experto)**: cada tarjeta ocupa 5/12 del ancho y cada entrada es una fila completa, así que la otra mitad queda vacía. Con tarjetas de más de 700 px de alto, el recorrido se duplica y el texto se lee en una columna estrecha.
- **Heurística o criterio**: UI visual (jerarquía y uso del espacio); H8.
- **Impacto**: más scroll y lectura más lenta para P2.
- **Evidencia**: capturas de la sección a 1440 px.
- **Corrección sugerida**: en `md` y superiores, línea de tiempo a una columna con la línea a la izquierda y tarjetas de unos 8/12 de ancho; o alternar solo cuando la tarjeta sea corta.

### [Bajo] Espacio antes del punto en el saludo

- **Ubicación**: hero, `h1`, todos los viewports (también visible en la captura del usuario en UAT).
- **Observación (persona)**: "Hola, soy Iván Aguilar ." con el punto separado.
- **Diagnóstico (experto)**: el salto de línea entre el `<span>` del apellido y el del punto en `HeroSection.astro` se renderiza como un espacio.
- **Heurística o criterio**: UI visual, pulido tipográfico.
- **Impacto**: cosmético, pero está en el titular más visible.
- **Evidencia**: `textContent` del `h1`: "Hola, soy Iván Aguilar .".
- **Corrección sugerida**: poner el punto en el mismo `<span>` del apellido o eliminar el espacio entre elementos.

## Mejoras

1. **Miniatura en las tarjetas de proyecto**: la evidencia visual está detrás de un botón "Galería" de baja prominencia. Mostrar la primera captura como portada en VetERP y Centro Neurológico Integral aumenta la probabilidad de que P2 la vea.
2. **Rol en cada proyecto**: las descripciones dicen qué es el producto, no qué hizo Iván. Una línea "Rol: desarrollo full stack, arquitectura y despliegue" ayuda a P2.
3. **Resumen del hero alineado a la izquierda en móvil**: 8 líneas centradas tienen inicios de línea irregulares y se leen peor; `text-left` en el párrafo bajo `lg`, o una versión más corta en móvil.
4. **Línea meta del hero**: "9+ años · Trujillo - Perú · .NET · React · GCP · AWS · Azure DevOps · IA" no menciona Laravel ni Angular, que el resumen ahora sí incluye.

## Lo que funciona bien

- El CTA "Descargar CV" está en el primer viewport móvil y funciona.
- Navegación por teclado: enlace "Saltar al contenido", foco visible, galería con `<dialog>` nativo, Escape y retorno del foco al botón.
- Contraste AA: texto atenuado 6,8:1 sobre tarjetas, botón primario 5,36:1, acento 7,2:1.
- Sin desbordamiento horizontal a 320 px (reflow).
- Todas las imágenes tienen `alt`; `lang="es"`; los íconos sociales del hero miden 44x44 px.

## Limitaciones y fuera de alcance

- Personas propuestas por el agente, no validadas con usuarios reales.
- Sin escaneo automático con axe (no está en el proyecto y no se agregó la dependencia), sin lector de pantalla real, sin red lenta ni `prefers-reduced-motion`.
- Emulación de viewport en el navegador integrado, no dispositivos reales.
- No se descargó el PDF; se verificó la respuesta del servidor.
- **Observación no confirmada**: en el panel de pruebas, la primera captura móvil mostró el hero vacío durante unos 2 s; las animaciones ya estaban terminadas y la siguiente captura se veía bien. Parece un artefacto del panel; la captura del usuario en un teléfono real se ve correcta.
