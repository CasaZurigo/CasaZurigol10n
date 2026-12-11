import { getLocales, type Locale } from "expo-localization";

import ar from "../../translations/reactnative/ar.json";
import bs from "../../translations/reactnative/bs.json";
import de from "../../translations/reactnative/de.json";
import en from "../../translations/reactnative/en.json";
import es from "../../translations/reactnative/es.json";
import fr from "../../translations/reactnative/fr.json";
import he from "../../translations/reactnative/he.json";
import hr from "../../translations/reactnative/hr.json";
import it from "../../translations/reactnative/it.json";
import ko from "../../translations/reactnative/ko.json";
import pl from "../../translations/reactnative/pl.json";
import ptPT from "../../translations/reactnative/pt-PT.json";
import ru from "../../translations/reactnative/ru.json";
import sq from "../../translations/reactnative/sq.json";
import sr from "../../translations/reactnative/sr.json";
import tr_ from "../../translations/reactnative/tr.json";
import uk from "../../translations/reactnative/uk.json";
import zhHans from "../../translations/reactnative/zh-HANS.json";
import zhHant from "../../translations/reactnative/zh-HANT.json";
import { SUPPORTED_LOCALES, type SupportedLanguage } from "./languages";

export {
  LANGUAGE_NAMES,
  SUPPORTED_LOCALES,
  type SupportedLanguage,
} from "./languages";

// The keys are German, so a phone with none of the app's languages reads German.
const SOURCE_LANGUAGE: SupportedLanguage = "de";

const bundles: Record<SupportedLanguage, Record<string, string>> = {
  ar,
  bs,
  de,
  en,
  es,
  fr,
  he,
  hr,
  it,
  ko,
  pl,
  "pt-pt": ptPT,
  ru,
  sq,
  sr,
  tr: tr_,
  uk,
  "zh-hans": zhHans,
  "zh-hant": zhHant,
};

function supportedLanguage(locale: string): SupportedLanguage | undefined {
  const lower = locale.toLowerCase();
  const [base] = lower.split(/[-_]/);

  if (base === "zh") {
    // Default to Traditional when no script in the tag, matching iOS.
    return lower.includes("hans") ? "zh-hans" : "zh-hant";
  }
  if (base === "pt") {
    return "pt-pt";
  }
  if (base === "sr" && lower.includes("latn")) {
    // The Serbian translation is Cyrillic, and iOS keeps it from Latin-script phones too.
    return undefined;
  }
  return SUPPORTED_LOCALES.some((locale) => locale.toLowerCase() === base)
    ? (base as SupportedLanguage)
    : undefined;
}

export function preferredLanguages(
  locales: Locale[] = getLocales(),
): SupportedLanguage[] {
  return locales.flatMap(
    ({ languageTag }) => supportedLanguage(languageTag) ?? [],
  );
}

export function currentLanguage(
  locales: Locale[] = getLocales(),
): SupportedLanguage {
  return preferredLanguages(locales)[0] ?? SOURCE_LANGUAGE;
}

function translate(key: string): string {
  return bundles[currentLanguage()][key] ?? key;
}

// Placeholders: %@ filled sequentially, %1$@/%2$@ by 1-indexed position.
export function tr(key: string, ...args: string[]): string {
  const text = translate(key);
  if (args.length === 0) return text;

  let result = text.replace(/%(\d+)\$@/g, (match, n) => {
    const i = parseInt(n, 10) - 1;
    return i >= 0 && i < args.length ? args[i] : match;
  });

  let idx = 0;
  result = result.replace(/%@/g, (match) =>
    idx < args.length ? args[idx++] : match,
  );

  return result;
}
