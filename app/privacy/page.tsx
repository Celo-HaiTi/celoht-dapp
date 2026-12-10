"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

export default function PrivacyPage() {
  const { t } = useI18n();
  return <div className="mx-auto max-w-3xl px-4 py-12 pb-28 sm:px-6 lg:px-8"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">CeloHT</p><h1 className="mt-3 font-display text-4xl font-semibold text-white">{t("page.privacy")}</h1><p className="mt-5 text-sm leading-7 text-parchment-100/70">{t("page.privacyDescription")}</p><Link href="/settings" className="mt-6 inline-flex text-sm font-semibold text-gold-300">{t("page.privacyBack")}</Link></div>;
}