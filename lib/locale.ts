export type Locale = "en" | "fr";
export const locales: Locale[] = ["en", "fr"];
export function localePath(locale: Locale, path = "/") {
  return `/${locale}${path === "/" ? "" : path}`;
}
