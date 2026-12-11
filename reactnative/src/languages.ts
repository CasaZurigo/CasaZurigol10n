// The Android app config reads this file at build time, so it imports nothing.
export const SUPPORTED_LOCALES = [
  "ar",
  "bs",
  "de",
  "en",
  "es",
  "fr",
  "he",
  "hr",
  "it",
  "ko",
  "pl",
  "pt-PT",
  "ru",
  "sq",
  "sr",
  "tr",
  "uk",
  "zh-Hans",
  "zh-Hant",
] as const;

export type SupportedLanguage = Lowercase<(typeof SUPPORTED_LOCALES)[number]>;

// Each language's own name, as iOS writes it; Hermes has no Intl.DisplayNames.
export const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
  ar: "العربية",
  bs: "bosanski",
  de: "Deutsch",
  en: "English",
  es: "español",
  fr: "français",
  he: "עברית",
  hr: "hrvatski",
  it: "italiano",
  ko: "한국어",
  pl: "polski",
  "pt-pt": "português",
  ru: "русский",
  sq: "shqip",
  sr: "српски",
  tr: "Türkçe",
  uk: "українська",
  "zh-hans": "中文",
  "zh-hant": "中文",
};
