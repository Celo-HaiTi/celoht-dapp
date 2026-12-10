"use client";

import Link from "next/link";
import { LifeBuoy, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/context";

export default function HelpPage() {
  const { t } = useI18n();
  return (
    <>
      <Breadcrumbs items={[{ label: t("help.support") }]} />
      <PageHero
        eyebrow={t("help.support")}
        title={t("help.title")}
        lead={t("help.description")}
      />
      <Section>
        <div className="grid max-w-5xl gap-4 sm:grid-cols-2">
          <Card className="help-card">
            <CardHeader>
              <span className="help-icon"><LifeBuoy size={19} aria-hidden="true" /></span>
              <CardTitle>{t("help.walletSupport")}</CardTitle>
            </CardHeader>
            <CardDescription>
              {t("help.walletDescription")} Celo Sepolia · chain ID 11142220.
            </CardDescription>
            <Link className="help-link mt-5" href="/wallet">{t("help.openFinance")}</Link>
          </Card>
          <Card className="help-card">
            <CardHeader>
              <span className="help-icon help-icon-forest"><ShieldCheck size={19} aria-hidden="true" /></span>
              <CardTitle>{t("help.staySecure")}</CardTitle>
            </CardHeader>
            <CardDescription>
              {t("help.securityDescription")} <Link className="help-inline-link" href="/education">{t("help.securityLessons")}</Link>
            </CardDescription>
            <Link className="help-link mt-5" href="/trust">{t("help.openTrust")}</Link>
          </Card>
        </div>
      </Section>
    </>
  );
}
