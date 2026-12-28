export const locales = ["en", "ar"];
export const defaultLocale = "en";

export const dirOf = (locale) => (locale === "ar" ? "rtl" : "ltr");

/** Public URL of a page. English keeps the original unprefixed addresses. */
export function localePath(locale, path) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/**
 * The page path without its locale. English is prerendered under `/en` and
 * served at `/`, so `usePathname` reports one on the server and the other in the
 * browser; stripping both keeps the two renders identical.
 */
export function stripLocale(pathname) {
  return pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
}
