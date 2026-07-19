export type LocalizedText =
  | string
  | {
      [locale: string]: string;
    }
  | undefined;

const DEFAULT_LOCALE = "es";

export function localize(
  value: LocalizedText,
  locale: string = DEFAULT_LOCALE
): string {
  if (!value) return "";

  if (typeof value === "string") {
    return value;
  }

  return (
    value[locale] ??
    value[DEFAULT_LOCALE] ??
    Object.values(value)[0] ??
    ""
  );
}