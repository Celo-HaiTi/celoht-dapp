import { en } from "./translations/en";
import { es } from "./translations/es";
import { fr } from "./translations/fr";
import { ht } from "./translations/ht";
import { ptBR } from "./translations/pt-BR";
import type { Language, TranslationDictionary, TranslationKey, TranslationValues } from "./types";

export const translations: Record<Language, TranslationDictionary> = { ht, en, fr, es, "pt-BR": ptBR };

export function translate(language: Language, key: TranslationKey, values?: TranslationValues): string {
  const value = translations[language][key];
  if (!value) {
    if (process.env.NODE_ENV !== "production") console.warn(`[i18n] Missing ${language} translation: ${key}`);
    return translations[language]["i18n.unavailableTranslation"] ?? "Translation unavailable";
  }
  return values ? value.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? `{${name}}`)) : value;
}

export * from "./config";
export * from "./types";