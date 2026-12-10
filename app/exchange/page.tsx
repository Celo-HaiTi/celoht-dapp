"use client";

import { ArrowRightLeft, Banknote } from "lucide-react";
import { useAccount } from "wagmi";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/context";

export default function ExchangePage() {
  const { isConnected } = useAccount();
  const { t } = useI18n();

  return (
    <>
      <Breadcrumbs items={[{ label: t("exchange.status") }]} />
      <PageHero
        eyebrow={t("exchange.status")}
        title={t("exchange.title")}
        lead={t("exchange.description")}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardHeader>
              <Banknote size={18} aria-hidden="true" />
              <CardTitle>{t("exchange.status")}</CardTitle>
            </CardHeader>
            <CardDescription>Unavailable until an official exchange integration provides live quotes and receipt-confirmed transactions.</CardDescription>
            <div className="mt-5 rounded-xl border border-navy-700/15 p-4 text-sm dark:border-parchment-100/10">
              <p className="font-medium">{t("exchange.notConfigured")}</p>
              <p className="mt-2 text-ink-soft dark:text-parchment-100/60">{isConnected ? t("exchange.connected") : t("exchange.connect")}</p>
            </div>
          </Card>
        </div>
      </Section>

      <Section eyebrow={t("exchange.status")} title={t("exchange.integrationStatus")}>
        <div className="flex items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-amber-800 dark:text-amber-200">
          <ArrowRightLeft size={18} aria-hidden="true" />
          {t("exchange.description")}
        </div>
      </Section>
    </>
  );
}
