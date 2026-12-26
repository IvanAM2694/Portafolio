import type { APIRoute } from "astro";
import { locales, type Locale } from "../i18n/ui";

/** One entry per locale, each listing every language version (hreflang) as Google recommends. */
export const GET: APIRoute = ({ site }) => {
  // BASE_URL is "/Portafolio" (UAT, no trailing slash) or "/" (prod): normalize before resolving.
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const root = new URL(base, site ?? "https://ivam.dev/");
  const homeOf = (locale: Locale) => new URL(locale === "es" ? "" : `${locale}/`, root).href;

  const alternates = [
    ...locales.map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${homeOf(locale)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${homeOf("es")}"/>`,
  ].join("\n");

  const urls = locales
    .map(
      (locale) => `  <url>
    <loc>${homeOf(locale)}</loc>
${alternates}
    <changefreq>monthly</changefreq>
    <priority>${locale === "es" ? "1.0" : "0.9"}</priority>
  </url>`,
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
