/**
 * Interface strings per locale. `en` is typed against `es`, so a missing or
 * extra key fails the type check instead of shipping an untranslated label.
 * Professional content (experience, projects) lives in src/data/userData.ts.
 */
import type { NavSectionId } from "../data/navSections";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** A value that must exist in every locale. */
export type Localized<T> = Record<Locale, T>;

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

const es = {
  meta: {
    htmlLang: "es",
    ogLocale: "es_PE",
    description: (name: string, brand: string, role: string, years: number, location: string) =>
      `Portafolio de ${name} (${brand}): ${role} con más de ${years} años de experiencia en tecnologías como .NET, Laravel, React y Angular, construyendo APIs, microservicios y serverless sobre GCP y AWS. ${location}.`,
    websiteAlternateName: (name: string) => `${name} — Portafolio`,
  },
  skipToContent: "Saltar al contenido",
  nav: {
    label: "Principal",
    sections: {
      home: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      technologies: "Tecnologías",
      contact: "Contacto",
    } satisfies Record<NavSectionId, string>,
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
  },
  language: {
    /** Text and label of the link that switches to the other locale. */
    switchText: "EN",
    switchLabel: "Read in English",
    switchLang: "en",
  },
  theme: {
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
  },
  hero: {
    greeting: "Hola, soy",
    yearsLabel: (years: number) => `${years}+ años`,
    downloadCv: "Descargar CV",
    viewProjects: "Ver proyectos",
    photoAlt: (name: string) => `Foto de ${name}`,
    socialLabel: "Redes sociales",
    follow: "Sígueme",
  },
  experience: {
    title: "Experiencia Laboral",
    present: "Presente",
    months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
    years: (count: number) => plural(count, "año", "años"),
    monthsCount: (count: number) => plural(count, "mes", "meses"),
    showMore: (count: number) => `Ver ${count} logros más`,
    showLess: "Ver menos",
  },
  projects: {
    title: "Proyectos Destacados",
    code: "Código",
    gallery: "Galería",
    viewProject: "Ver Proyecto",
    linkSoon: "Enlace próximamente",
  },
  technologies: {
    title: "Tecnologías",
  },
  contact: {
    title: "Contacto",
    intro: "¿Interesado en trabajar juntos? Escríbeme por correo o por LinkedIn.",
    email: "Escribir un correo",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  gallery: {
    label: "Galería",
    close: "Cerrar galería",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    images: "Imágenes del proyecto",
    /** Placeholders filled in the browser: {index}, {total}, {alt}. */
    dotLabel: "Imagen {index} de {total}: {alt}",
  },
};

type UiStrings = typeof es;

const en: UiStrings = {
  meta: {
    htmlLang: "en",
    ogLocale: "en_US",
    description: (name, brand, role, years, location) =>
      `Portfolio of ${name} (${brand}): ${role} with ${years}+ years of experience in technologies such as .NET, Laravel, React and Angular, building APIs, microservices and serverless solutions on GCP and AWS. ${location}.`,
    websiteAlternateName: (name) => `${name} — Portfolio`,
  },
  skipToContent: "Skip to content",
  nav: {
    label: "Main",
    sections: {
      home: "Home",
      experience: "Experience",
      projects: "Projects",
      technologies: "Technologies",
      contact: "Contact",
    },
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  language: {
    switchText: "ES",
    switchLabel: "Ver en español",
    switchLang: "es",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  hero: {
    greeting: "Hi, I'm",
    yearsLabel: (years) => `${years}+ years`,
    downloadCv: "Download CV",
    viewProjects: "View projects",
    photoAlt: (name) => `Photo of ${name}`,
    socialLabel: "Social links",
    follow: "Follow me",
  },
  experience: {
    title: "Work Experience",
    present: "Present",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    years: (count) => plural(count, "year", "years"),
    monthsCount: (count) => plural(count, "month", "months"),
    showMore: (count) => `Show ${count} more achievements`,
    showLess: "Show less",
  },
  projects: {
    title: "Featured Projects",
    code: "Code",
    gallery: "Gallery",
    viewProject: "View Project",
    linkSoon: "Link coming soon",
  },
  technologies: {
    title: "Technologies",
  },
  contact: {
    title: "Contact",
    intro: "Interested in working together? Reach me by email or on LinkedIn.",
    email: "Send an email",
  },
  footer: {
    rights: "All rights reserved.",
  },
  gallery: {
    label: "Gallery",
    close: "Close gallery",
    previous: "Previous image",
    next: "Next image",
    images: "Project images",
    dotLabel: "Image {index} of {total}: {alt}",
  },
};

export const ui: Localized<UiStrings> = { es, en };

/** Locale of the page being rendered; Astro derives it from the URL. */
export function getLocale(currentLocale: string | undefined): Locale {
  return locales.includes(currentLocale as Locale) ? (currentLocale as Locale) : defaultLocale;
}

export function useTranslations(locale: Locale): UiStrings {
  return ui[locale];
}
