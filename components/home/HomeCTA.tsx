"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export function PrimaryCTA() {
  const { t } = useI18n();
  return <Link href="#workspace" className="primary-cta">{t("cta.enter")} <ArrowDown size={16} aria-hidden="true" /></Link>;
}

export function SecondaryCTA() {
  const { t } = useI18n();
  return <Link href="/learn" className="secondary-cta">{t("cta.explore")} <ArrowUpRight size={16} aria-hidden="true" /></Link>;
}
