"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAccount, useSignMessage } from "wagmi";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  BackendRequestError,
  getBackendAgentApplication,
  getBackendCourses,
  getBackendProfile,
  getBackendProgress,
  getBackendReforestation,
  getBackendTransactions,
  isBackendConfigured,
  requestWalletNonce,
  submitBackendAgentApplication,
  verifyWalletSignature,
  type BackendAgentApplication,
  type BackendProgressRecord,
  type BackendReforestationProject,
  type BackendTransaction,
} from "@/lib/backend";
import { useI18n } from "@/lib/i18n/context";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";

type Session = { walletAddress: string };
type Course = {
  id: string;
  title: string;
  summary: string;
  language?: string;
  level?: string;
  passing_score?: number;
  lessons?: { id: string; position: number; title: string }[];
};

export default function PilotPage() {
  const { address, isConnected } = useAccount();
  const { t } = useI18n();
  const translationRef = useRef(t);
  const chainId = useWalletChainId();
  const { signMessageAsync } = useSignMessage();
  const [session, setSession] = useState<Session | null>(null);
  const [authError, setAuthError] = useState<string>();
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<BackendProgressRecord[]>([]);
  const [agentApplication, setAgentApplication] = useState<BackendAgentApplication | null>(null);
  const [agentLoadError, setAgentLoadError] = useState<string>();
  const [agentApplicationSubmitted, setAgentApplicationSubmitted] = useState(false);
  const [submittingAgent, setSubmittingAgent] = useState(false);
  const [projects, setProjects] = useState<BackendReforestationProject[]>([]);
  const [transactions, setTransactions] = useState<BackendTransaction[]>([]);
  const [status, setStatus] = useState<string>();
  const authenticated = Boolean(session && isConnected && address && session.walletAddress.toLowerCase() === address.toLowerCase());

  useEffect(() => {
    translationRef.current = t;
  }, [t]);

  useEffect(() => {
    let active = true;
    if (!isBackendConfigured()) {
      return () => { active = false; };
    }
    void getBackendCourses()
      .then((result) => { if (active) setCourses(result.map((course) => ({ id: course.id, title: course.title, summary: course.description ?? "" }))); })
      .catch((cause) => { if (active) setStatus(cause instanceof Error ? cause.message : translationRef.current("pilot.coursesLoadFailed")); });
    void getBackendReforestation()
      .then((result) => { if (active) setProjects(result); })
      .catch((cause) => { if (active) setStatus(cause instanceof Error ? cause.message : translationRef.current("pilot.projectsLoadFailed")); });
    if (address) void getBackendTransactions(address)
      .then((result) => { if (active) setTransactions(result); })
      .catch(() => { if (active) setTransactions([]); });
    if (address && isConnected) {
      void getBackendProfile()
        .then(async (profile) => {
          if (!active || profile.walletAddress.toLowerCase() !== address.toLowerCase()) return;
          setSession(profile);
          const [applicationResult, progressResult] = await Promise.allSettled([
            getBackendAgentApplication(),
            getBackendProgress(),
          ]);
          if (!active) return;
          if (applicationResult.status === "fulfilled") {
            setAgentApplication(applicationResult.value);
            setAgentLoadError(undefined);
          } else if (applicationResult.reason instanceof BackendRequestError && applicationResult.reason.status === 404) {
            setAgentApplication(null);
            setAgentLoadError(undefined);
          } else {
            setAgentLoadError(applicationResult.reason instanceof Error ? applicationResult.reason.message : translationRef.current("pilot.applicationLoadFailed"));
          }
          if (progressResult.status === "fulfilled") setProgress(progressResult.value);
        })
        .catch(() => { if (active) setSession(null); });
    }
    return () => { active = false; };
  }, [address, isConnected]);

  async function login() {
    if (!address || !isConnected || chainId !== 11142220) {
      setAuthError(t("pilot.walletSepoliaRequired"));
      return;
    }
    setAuthError(undefined);
    try {
      const nonce = await requestWalletNonce(address);
      const signature = await signMessageAsync({ message: nonce.message });
      await verifyWalletSignature(address, nonce.nonce, signature);
      const result = await getBackendProfile();
      if (result.walletAddress.toLowerCase() !== address.toLowerCase()) throw new Error(t("pilot.walletMismatch"));
      setSession(result);
      const [applicationResult, progressResult] = await Promise.allSettled([
        getBackendAgentApplication(),
        getBackendProgress(),
      ]);
      if (applicationResult.status === "fulfilled") {
        setAgentApplication(applicationResult.value);
        setAgentLoadError(undefined);
      } else if (applicationResult.reason instanceof BackendRequestError && applicationResult.reason.status === 404) {
        setAgentApplication(null);
        setAgentLoadError(undefined);
      } else {
        setAgentLoadError(applicationResult.reason instanceof Error ? applicationResult.reason.message : t("pilot.applicationLoadFailed"));
      }
      if (progressResult.status === "fulfilled") setProgress(progressResult.value);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : t("pilot.loginFailed"));
    }
  }

  async function submitAgent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingAgent) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmittingAgent(true);
    try {
      await submitBackendAgentApplication({
        fullName: String(form.get("fullName") ?? "").trim(),
        contact: String(form.get("contact") ?? "").trim(),
        location: String(form.get("location") ?? "").trim(),
        community: String(form.get("community") ?? "").trim(),
      });
      setStatus(`${t("pilot.agentApplicationSubmitted")} ${t("pilot.identityNotAssumed")}`);
      setAgentApplicationSubmitted(true);
      formElement.reset();
      try {
        setAgentApplication(await getBackendAgentApplication());
        setAgentLoadError(undefined);
      } catch (cause) {
        setAgentLoadError(cause instanceof Error ? cause.message : t("pilot.applicationStatusUnavailable", { reason: t("common.unavailable") }));
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("pilot.applicationFailed"));
    } finally {
      setSubmittingAgent(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow={t("pilot.pageEyebrow")}
        title={t("pilot.title")}
        lead={t("pilot.pageLead")}
      />
      <Section>
        <Card className="max-w-3xl">
          <CardHeader>
            <CardTitle>{t("pilot.authentication")}</CardTitle>
          </CardHeader>
          <CardDescription>
            {!isBackendConfigured()
              ? t("pilot.backendUnavailable")
              : authenticated
              ? t("pilot.signedInWallet", { address: session?.walletAddress.slice(0, 8) ?? "" })
              : isConnected
                ? t("pilot.signNonce")
                : t("pilot.connectSepolia")}
          </CardDescription>
          {!authenticated && isConnected && (
            <Button className="mt-5" onClick={login} disabled={chainId !== 11142220}>
              {t("pilot.signIn")}
            </Button>
          )}
          {isConnected && chainId !== 11142220 ? <p className="mt-3 text-sm text-amber-200" role="alert">{t("pilot.switchNetwork")}</p> : null}
          {authError && (
            <p className="mt-3 text-sm text-red-300" role="alert">
              {authError}
            </p>
          )}
        </Card>
      </Section>
      {status && (
        <Section>
          <p className="text-sm text-cyan-200" role="status">
            {status}
          </p>
        </Section>
      )}
      <Section eyebrow={t("common.learn")} title={t("pilot.publishedCourses")}>
        <div className="grid gap-4 lg:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.id}>
              <CardHeader>
                <CardTitle>{course.title}</CardTitle>
              </CardHeader>
              <CardDescription>{course.summary}</CardDescription>
              <p className="mt-3 text-xs text-parchment-100/55">{t("pilot.coursePublished")}</p>
            </Card>
          ))}
        </div>
        {courses.length === 0 && (
          <p className="text-sm text-parchment-100/55">
            {t("pilot.noCourses")}
          </p>
        )}
        <p className="mt-4 text-sm text-parchment-100/55">{t("pilot.lessonLimitationDetail")}</p>
        {session ? <p className="mt-2 text-xs text-parchment-100/45">{t("pilot.savedProgress", { count: progress.length })}</p> : null}
      </Section>
      {authenticated && (
        <>
          <Section eyebrow={t("agentPilot.network")} title={t("pilot.application")}>
            <Card className="max-w-2xl">
              {agentLoadError ? <CardDescription role="alert">{t("pilot.applicationStatusUnavailable", { reason: agentLoadError })}</CardDescription> : agentApplication ? <CardDescription>{t("pilot.applicationOnFile", { review: agentApplication.off_chain_kyc_status ?? t("common.unavailable"), registry: agentApplication.on_chain_registry_status ?? t("common.unavailable") })} {t("pilot.statusProvidedByBackend")}</CardDescription> : agentApplicationSubmitted ? <CardDescription>{t("pilot.applicationReviewPending")}</CardDescription> : <form className="space-y-3" onSubmit={submitAgent}>
                <input
                  name="fullName"
                  required
                  placeholder={t("pilot.fullName")}
                  className="w-full rounded-lg border border-white/10 bg-white/5 p-3"
                />
                <input
                  name="contact"
                  required
                  placeholder={t("pilot.emailPhone")}
                  className="w-full rounded-lg border border-white/10 bg-white/5 p-3"
                />
                <input
                  name="location"
                  required
                  placeholder={t("pilot.location")}
                  className="w-full rounded-lg border border-white/10 bg-white/5 p-3"
                />
                <input
                  name="community"
                  required
                  placeholder={t("pilot.community")}
                  className="w-full rounded-lg border border-white/10 bg-white/5 p-3"
                />
                <Button type="submit" disabled={submittingAgent}>{submittingAgent ? t("pilot.submitting") : t("pilot.submit")}</Button>
              </form>}
            </Card>
          </Section>
          <Section eyebrow={t("agentPilot.network")} title={t("pilot.serviceSimulations")}>
            <p className="text-sm text-parchment-100/55">{t("pilot.serviceSimulationUnavailable")} {t("pilot.noServiceRecord")}</p>
          </Section>
          <Section eyebrow={t("common.reforest")} title={t("pilot.projects")}>
            {projects.length ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {projects.map((project) => (
                  <Card key={project.id}>
                    <CardHeader><CardTitle>{project.title}</CardTitle></CardHeader>
                    <CardDescription>{project.description || t("pilot.projectDescriptionMissing")}</CardDescription>
                    <p className="mt-3 text-sm text-parchment-100/60">{t("pilot.projectLocation", { location: project.location || t("pilot.notProvided") })}</p>
                    <p className="mt-2 text-sm text-parchment-100/60">{t("pilot.contributionRecords", { count: project.financialContributionCount })} · {t("pilot.verifiedTrees", { count: project.verifiedTreesPlanted })}</p>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-sm text-parchment-100/55">{t("pilot.noProjects")}</p>
            )}
            <div className="mt-5 flex flex-wrap gap-4">
              <Link href="/donations" className="text-sm font-semibold text-gold-300">{t("pilot.openContribution")}</Link>
              <p className="text-sm text-parchment-100/55">{t("pilot.plantingUnavailable")}</p>
            </div>
          </Section>
          <Section eyebrow={t("pilot.activity")} title={t("pilot.indexedHistory")}>
            {transactions.length ? <div className="space-y-3">{transactions.map((transaction) => <Card key={transaction.id}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-medium text-white">{transaction.event_name}</p><a className="mt-1 block break-all font-mono text-xs text-parchment-100/50 underline" href={`https://celo-sepolia.blockscout.com/tx/${transaction.transaction_hash}`} target="_blank" rel="noreferrer">{transaction.transaction_hash}</a></div><span className="text-xs text-parchment-100/60">{transaction.confirmed ? t("pilot.transactionConfirmed") : t("pilot.transactionUnconfirmed")} · {t("pilot.block", { number: transaction.block_number })}</span></div></Card>)}</div> : <p className="text-sm text-parchment-100/55">{t("pilot.noTransactionsForWallet")}</p>}
          </Section>
        </>
      )}
    </>
  );
}
