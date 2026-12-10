"use client";

import { useAccount, useReadContract } from "wagmi";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { abis, getContractAddress, isContractDeployed } from "@/lib/contracts";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useEffect, useState } from "react";
import { getBackendCertificates, isBackendConfigured, type BackendCertificate } from "@/lib/backend";
import { useI18n } from "@/lib/i18n/context";

export default function CertificatesPage() {
  const { language, t } = useI18n();
  const { address, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const deployed = isContractDeployed(chainId, "CeloHTEducation");
  const educationAddress = getContractAddress(chainId, "CeloHTEducation");
  const eligiblePayments = useReadContract({ address: educationAddress, abi: abis.CeloHTEducation, functionName: "eligiblePayments", args: address ? [address] : undefined, query: { enabled: Boolean(address && deployed) } });
  const [serverCertificates, setServerCertificates] = useState<BackendCertificate[]>([]);
  const [certificateStatus, setCertificateStatus] = useState(
    isBackendConfigured() && isConnected
      ? t("certificates.checking")
      : t("certificates.unavailable"),
  );

  useEffect(() => {
    if (!isBackendConfigured() || !isConnected) {
      return;
    }
    let active = true;
    getBackendCertificates()
      .then((records) => {
        if (!active) return;
        setServerCertificates(records);
        setCertificateStatus(records.length
          ? `${records.length} ${t("certificates.serverIssued").toLowerCase()}`
          : t("certificates.unavailable"));
      })
      .catch(() => {
        if (active) setCertificateStatus(t("certificates.unavailable"));
      });
    return () => { active = false; };
  }, [isConnected, t]);

  return (
    <>
      <Breadcrumbs items={[{ label: t("certificates.title") }]} />
      <PageHero
        eyebrow={`${t("common.learn")} · ${t("certificates.title")}`}
        title={t("certificates.title")}
        lead={t("certificates.description")}
      />
      <Section>
        <Card className="max-w-2xl">
          <CardTitle>{!isConnected ? t("certificates.learningRecord") : t("certificates.certificateRecord")}</CardTitle>
          <CardDescription className="mt-3">
            {certificateStatus}. {t("certificates.browserProgress")}
          </CardDescription>
          {serverCertificates.length > 0 && (
            <div className="mt-5 space-y-3">
              {serverCertificates.map((record) => (
                <div key={record.id} className="rounded-xl border border-gold-500/30 bg-gold-500/5 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <strong className="text-white">{record.certificate_number}</strong>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300">{t("certificates.serverIssued")}</span>
                  </div>
                  <p className="mt-2 text-sm text-parchment-100/60">
                    {new Date(record.issued_at).toLocaleDateString(language)} · {t("certificates.course")} {record.course_id}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </Section>
      {deployed && address ? (
        <Section>
          <Card className="max-w-xl">
            <CardTitle>{t("certificates.onChainEligibility")}</CardTitle>
            <CardDescription className="mt-2">
              {eligiblePayments.isLoading ? t("certificates.loadingEligibility") : `${t("certificates.awaitingIssuance")} ${String(eligiblePayments.data ?? 0n)}.`}
            </CardDescription>
          </Card>
        </Section>
      ) : null}
    </>
  );
}
