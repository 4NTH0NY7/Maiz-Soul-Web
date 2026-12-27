import type { Locale } from "@/i18n/config";

/** Prefijo del ancla que abre una categoría del menú: "#menu-arepas". */
export const MENU_LINK_PREFIX = "#menu-";

/** Página del menú, opcionalmente abierta en una categoría: /es/menu/#menu-arepas. */
export const menuHref = (lang: Locale, category?: string) =>
  `/${lang}/menu/${category ? `${MENU_LINK_PREFIX}${category}` : ""}`;

/** Sección de la landing desde cualquier página: /es/#cafe. */
export const homeHref = (lang: Locale, section?: string) => `/${lang}/${section ? `#${section}` : ""}`;
