import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siAstro,
  siClaude,
  siCypress,
  siDotnet,
  siGooglecloud,
  siKubernetes,
  siLaravel,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siReact,
  siTypescript,
} from "simple-icons";
import { CUSTOM_TECH_ICONS, type TechIconData } from "./customTechIcons";

export type { TechIconData };

/** Simple Icons primero; si no existe → customTechIcons (SVG propio). Ver .cursor/rules/tech-icons.mdc */

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  Angular: siAngular,
  ".NET": siDotnet,
  PHP: siPhp,
  Laravel: siLaravel,
  Astro: siAstro,
  PostgreSQL: siPostgresql,
  "Google Cloud": siGooglecloud,
  Kubernetes: siKubernetes,
  Cypress: siCypress,
  Claude: siClaude,
};

/**
 * Marcas cuyo color oficial es negro o casi negro: en el tema oscuro serían
 * invisibles, así que se pintan con el color de texto del tema (ivam.text),
 * que se adapta a claro y oscuro.
 */
const THEMED_ICONS = new Set(["Next.js", "Angular"]);

function fromSimpleIcon(name: string, icon: SimpleIcon): TechIconData {
  return { title: icon.title, path: icon.path, hex: icon.hex, themed: THEMED_ICONS.has(name) };
}

export function getTechIcon(name: string): TechIconData | undefined {
  const simple = SIMPLE_ICON_MAP[name];
  if (simple) return fromSimpleIcon(name, simple);
  return CUSTOM_TECH_ICONS[name];
}
