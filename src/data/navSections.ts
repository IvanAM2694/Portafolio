/** Section anchors, identical in every locale; labels live in src/i18n/ui.ts. */
export const navSectionIds = ["home", "experience", "projects", "technologies", "contact"] as const;

export type NavSectionId = (typeof navSectionIds)[number];
