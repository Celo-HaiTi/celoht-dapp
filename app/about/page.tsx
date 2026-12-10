"use client";

import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/context";

export default function AboutPage() {
  const { t } = useI18n();
  return (
    <>
      <Breadcrumbs items={[{ label: t("page.about") }]} />
      <PageHero
        eyebrow={t("page.about")}
        title={t("page.aboutTitle")}
        lead={t("page.aboutLead")}
      />

      <Section eyebrow={t("page.mission")} title={t("page.missionTitle")}>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardTitle>{t("page.financialInclusion")}</CardTitle>
            <CardDescription className="mt-3">{t("page.financialInclusionDescription")}</CardDescription>
          </Card>
          <Card>
            <CardTitle>{t("page.communityTrust")}</CardTitle>
            <CardDescription className="mt-3">{t("page.communityTrustDescription")}</CardDescription>
          </Card>
          <Card>
            <CardTitle>{t("page.environmentalAction")}</CardTitle>
            <CardDescription className="mt-3">{t("page.environmentalActionDescription")}</CardDescription>
          </Card>
        </div>
      </Section>

      <Section eyebrow={t("page.noTokenPolicy")} title={t("page.noTokenTitle")}>
        <p className="max-w-3xl text-sm text-ink-soft dark:text-parchment-100/70">
          {t("page.noTokenDescription")}
        </p>
        <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-gold-800 dark:text-gold-300">
          {t("page.returnOverview")} →
        </Link>
      </Section>
    </>
  );
}
