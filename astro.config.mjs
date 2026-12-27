import tailwind from '@astrojs/tailwind';
import { defineConfig } from 'astro/config';

const site =
  process.env.PUBLIC_SITE_URL ??
  (process.env.ASTRO_ENV === 'prod'
    ? 'https://ivam.dev'
    : 'https://IvanAM2694.github.io');

const base =
  process.env.PUBLIC_BASE_PATH ??
  (process.env.ASTRO_ENV === 'prod' ? '/' : '/Portafolio');

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  site,
  base,
  // Spanish stays at the root (existing URLs keep working); English lives under /en/.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
