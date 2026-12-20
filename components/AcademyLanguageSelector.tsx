"use client";

import { Globe2 } from "lucide-react";
import { isLanguage, languageLabels } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/context";
import { supportedLanguages } from "@/lib/i18n/types";
import { useAccount } from "wagmi";
import { setAcademyLanguage } from "@/lib/academy/state";

export default function AcademyLanguageSelector() {
  const { language, setLanguage, t } = useI18n();
  const { address } = useAccount();

  return (
    <label className="academy-language-selector">
      <Globe2 size={16} aria-hidden="true" />
      <span className="sr-only">{t("learn.language")}</span>
      <select
        aria-label={t("learn.language")}
        value={language}
        onChange={(event) => {
          if (isLanguage(event.target.value)) {
            setLanguage(event.target.value);
            setAcademyLanguage(event.target.value, undefined, address?.toLowerCase() ?? "guest");
          }
        }}
      >
        {supportedLanguages.map((code) => (
          <option key={code} value={code}>{languageLabels[code]}</option>
        ))}
      </select>
    </label>
  );
}
