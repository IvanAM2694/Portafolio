#!/usr/bin/env node
/**
 * Verificación estática post-build (complemento a Lighthouse).
 * Falla si faltan artefactos críticos en dist/.
 *
 * VERIFY_PROFILE=prod (default) — build prod, indexable, canonical ivam.dev
 * VERIFY_PROFILE=uat — build UAT GitHub Pages, noindex + base /Portafolio/
 */
import { readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const profile = process.env.VERIFY_PROFILE ?? "prod";
const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");

const requiredFiles = [
  "index.html",
  "en/index.html",
  "robots.txt",
  "sitemap.xml",
  "favicon.svg",
  "cv-ivan-aguilar.pdf",
  "cv-ivan-aguilar-en.pdf",
];

let failed = false;

function check(name, ok, detail = "") {
  if (ok) {
    console.log(`[OK] ${name}${detail ? ` — ${detail}` : ""}`);
  } else {
    console.error(`[FAIL] ${name}${detail ? ` — ${detail}` : ""}`);
    failed = true;
  }
}

if (!existsSync(dist)) {
  console.error("[FAIL] dist/ no existe. Ejecutar npm run build:prod primero.");
  process.exit(1);
}

console.log(`Perfil: ${profile}`);

for (const file of requiredFiles) {
  const path = join(dist, file);
  check(file, existsSync(path), existsSync(path) ? `${statSync(path).size} bytes` : "missing");
}

const pages = [
  { file: "index.html", lang: "es", canonical: "https://ivam.dev/", cvLabel: "Descargar CV", cvFile: "cv-ivan-aguilar.pdf" },
  { file: "en/index.html", lang: "en", canonical: "https://ivam.dev/en/", cvLabel: "Download CV", cvFile: "cv-ivan-aguilar-en.pdf" },
];

for (const page of pages) {
  const html = readFileSync(join(dist, page.file), "utf8");
  const tag = `[${page.lang}]`;

  if (profile === "uat") {
    check(`${tag} meta robots noindex (UAT)`, /noindex/i.test(html));
  } else {
    check(`${tag} meta robots index (prod)`, /index,\s*follow/i.test(html));
    check(`${tag} sin noindex (prod)`, !/noindex/i.test(html));
  }

  check(`${tag} <html lang>`, html.includes(`<html lang="${page.lang}"`));
  check(`${tag} canonical`, html.includes(`<link rel="canonical" href="${page.canonical}"`));
  check(`${tag} hreflang es/en/x-default`, ["es", "en", "x-default"].every((l) => html.includes(`hreflang="${l}"`)));
  check(`${tag} og:image`, html.includes("og:image"));
  check(`${tag} JSON-LD Person`, html.includes('"@type":"Person"') || html.includes('"@type": "Person"'));
  check(`${tag} ${page.cvLabel}`, html.includes(page.cvLabel));
  check(`${tag} enlace al CV del idioma`, html.includes(page.cvFile));
}

const astroDir = join(dist, "_astro");
check("_astro/ generado", existsSync(astroDir));

process.exit(failed ? 1 : 0);
