import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import ogSocialSrc from "../assets/og-social.jpg";
import ogSocialEnSrc from "../assets/og-social-en.jpg";
import type { Locale } from "../i18n/ui";
import { absoluteUrl, PROD_SITE } from "./siteEnv";

export { ogSocialSrc };

/** Imagen OG 1200×630 por idioma (generadas por scripts/generate-og.mjs). */
const OG_BY_LOCALE = { es: ogSocialSrc, en: ogSocialEnSrc } satisfies Record<Locale, ImageMetadata>;

export async function getOgSocialImage(
  site: URL | string = PROD_SITE,
  locale: Locale = "es",
): Promise<string> {
  const optimized = await getImage({
    src: OG_BY_LOCALE[locale],
    width: 1200,
    height: 630,
    format: "jpg",
  });
  return absoluteUrl(optimized.src, site);
}
