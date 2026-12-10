"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Leaf,
  MapPin,
  Send,
  ShieldCheck,
  Users,
  WalletCards,
} from "lucide-react";
import { useAccount, useBalance } from "wagmi";
import { ConnectWalletButton } from "@/ConnectWalletButton";
import { HeroBackground } from "@/components/home/HeroBackground";
import { courses } from "@/lib/data/courses";
import { getAcademyState } from "@/lib/academy/state";
import { useI18n } from "@/lib/i18n/context";
import { formatTokenAmount, shortenAddress } from "@/lib/utils";
import { useUsdmBalance } from "@/lib/web3/useUsdmBalance";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";

const progressCache = new Map<string, { raw: string; value: string[] }>();

export default function HomePage() {
  const { address, isConnected } = useAccount();
  const { t } = useI18n();
  const completedCourses = useSyncExternalStore(subscribeProgress, () => readProgress(address), () => []);
  const chainId = useWalletChainId();
  const celoBalance = useBalance({ address, query: { enabled: Boolean(address) } });
  const usdmBalance = useUsdmBalance(address, chainId);
  const celoAmount = celoBalance.data ? formatTokenAmount(celoBalance.data.value, celoBalance.data.decimals) : "—";
  const usdmAmount = usdmBalance.data ? formatTokenAmount(usdmBalance.data.value, usdmBalance.data.decimals) : "—";

  const modules = [
    { label: t("common.learn"), eyebrow: t("common.learn"), description: t("overview.moduleLearnDescription"), href: "/learn", icon: GraduationCap, action: t("overview.openLearn"), tone: "gold" },
    { label: t("common.finance"), eyebrow: t("common.wallet"), description: t("overview.moduleFinanceDescription"), href: "/wallet", icon: WalletCards, action: t("common.open"), tone: "cyan" },
    { label: t("common.agents"), eyebrow: t("common.agents"), description: t("overview.moduleAgentsDescription"), href: "/agents", icon: Users, action: t("common.agents"), tone: "green" },
    { label: t("common.reforest"), eyebrow: t("common.reforest"), description: t("overview.moduleReforestDescription"), href: "/reforestation", icon: Leaf, action: t("common.reforest"), tone: "green" },
  ] as const;

  return (
    <div className="workspace-bg min-h-[calc(100dvh-64px)] overflow-hidden px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-8 lg:pb-12">
      <div className="mx-auto max-w-7xl">
        <section className="cinematic-hero" aria-labelledby="hero-heading">
          <HeroBackground />
          <div className="hero-copy">
            <p className="section-kicker">{t("overview.eyebrow")}</p>
            <h1 id="hero-heading" className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">{t("overview.heroTitle")}</h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-parchment-100/68 sm:text-base">{t("overview.heroDescription")}</p>
            <div className="hero-actions">
              <Link href="/learn" className="hero-primary-action">{t("overview.openLearn")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link href="/wallet" className="hero-secondary-action">{t("common.finance")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-parchment-100/42"><span className={`status-dot ${isConnected ? "status-dot-live" : ""}`} />{isConnected && address ? t("overview.connectedWallet", { address: shortenAddress(address) }) : t("overview.walletDisconnected")}</div>
          </div>
          <div className="hero-brief" aria-label="Wallet status">
            <div className="hero-brief-header"><span className="section-kicker">{t("overview.liveWorkspace")}</span><span className={`status-dot ${isConnected ? "status-dot-live" : ""}`} /></div>
            {isConnected ? <>
              <p className="hero-brief-label">{t("overview.connectedWalletStatus")}</p>
              <p className="hero-brief-address">{address ? shortenAddress(address, 6) : "Unavailable"}</p>
              <div className="hero-brief-balances">
                <div><span>CELO</span><strong>{celoBalance.isLoading ? "..." : celoBalance.error ? "Unavailable" : celoAmount}</strong></div>
                <div><span>USDm</span><strong>{usdmBalance.isLoading ? "..." : usdmBalance.error ? "Unavailable" : usdmAmount}</strong></div>
              </div>
              <Link href="/wallet" className="hero-brief-link">{t("common.open")} {t("common.finance")} <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </> : <>
              <p className="hero-brief-title">{t("overview.connectWalletTitle")}</p>
              <p className="hero-brief-copy">{t("overview.connectWalletDescription")}</p>
              <ConnectWalletButton />
            </>}
          </div>
        </section>

        <div className="hero-proof-strip" aria-label="CeloHT workspace highlights">
          <div><span>01</span><p><strong>Celo ecosystem</strong><small>Wallet-first infrastructure</small></p></div>
          <div><span>02</span><p><strong>Learn & build</strong><small>Practical academy resources</small></p></div>
          <div><span>03</span><p><strong>Community impact</strong><small>Projects with real context</small></p></div>
        </div>

        <header id="workspace" className="workspace-intro mt-2 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 pt-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker">{t("navigation.workspace")}</p><h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{t("overview.workspaceTitle")}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-parchment-100/62">{t("overview.workspaceDescription")}</p></div>
          <div className="hidden text-right sm:block"><p className="text-xs text-parchment-100/42">{isConnected ? t("overview.connectedWalletStatus") : t("overview.workspaceStatus")}</p><p className="mt-1 font-mono text-xs text-parchment-100/72">{isConnected && address ? shortenAddress(address) : t("overview.walletNotConnected")}</p></div>
        </header>

        <section className="mt-7" aria-labelledby="actions-heading">
          <div className="flex items-end justify-between gap-4"><div><p className="section-kicker">{t("overview.nextMove")}</p><h2 id="actions-heading" className="mt-1 font-display text-xl font-semibold text-white">{t("overview.exploreCeloht")}</h2></div><span className="hidden text-xs text-parchment-100/40 sm:block">{t("common.open")}</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map(({ label, eyebrow, description, href, icon: Icon, action, tone }, index) => (
              <Link
                key={href}
                href={href}
                className={`module-card module-card-${tone} reveal-delay-${index} group`}
                onPointerMove={trackModuleCardPointer}
                onPointerLeave={resetModuleCardPointer}
              >
                <div className="flex items-start justify-between"><span className="module-icon"><Icon size={21} aria-hidden="true" /></span><ArrowUpRight size={17} className="text-parchment-100/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></div>
                <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment-100/42">{eyebrow}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">{label}</h3>
                <p className="mt-2 min-h-12 text-sm leading-5 text-parchment-100/60">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold-300">{action}<ArrowUpRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-7 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
          <section className="workspace-panel" aria-labelledby="finance-heading">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><p className="section-kicker">{t("common.finance")}</p><h2 id="finance-heading" className="mt-1 font-display text-xl font-semibold text-white">{t("overview.walletSnapshot")}</h2><p className="mt-1 text-sm text-parchment-100/52">{isConnected ? t("overview.walletSnapshotDescription") : t("overview.walletDisconnectedDescription")}</p></div><WalletCards className="text-gold-300" size={22} aria-hidden="true" /></div>
            {!isConnected ? <div className="mt-7 flex flex-col items-start gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-cyan-300" size={18} aria-hidden="true" /><p className="max-w-md text-sm leading-6 text-parchment-100/62">{t("overview.walletSafety")}</p></div><ConnectWalletButton /></div> : <><div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5"><BalanceItem label="CELO" value={celoBalance.isLoading ? "Loading" : celoBalance.error ? "Unavailable" : celoAmount} /><BalanceItem label="USDm" value={usdmBalance.isLoading ? "Loading" : usdmBalance.error ? "Unavailable" : usdmAmount} /></div>{celoBalance.error && <p className="mt-4 text-xs text-amber-200" role="alert">CELO balance could not be loaded. Check your RPC connection and retry.</p>}<div className="mt-6 flex flex-wrap gap-2"><ActionButton href="/wallet/send" icon={<Send size={15} />} label={t("overview.send")} /><ActionButton href="/wallet/receive" icon={<ArrowDownLeft size={15} />} label={t("overview.receive")} /><Link href="/wallet/activity" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/12 px-4 py-2 text-sm font-semibold text-parchment-100/75 transition hover:border-gold-300/50 hover:text-white"><Activity size={15} aria-hidden="true" /> {t("overview.activity")}</Link></div></>}</section>

          <section className="workspace-panel" aria-labelledby="progress-heading"><div className="flex items-start justify-between gap-3"><div><p className="section-kicker">{t("common.learn")}</p><h2 id="progress-heading" className="mt-1 font-display text-xl font-semibold text-white">{t("learn.progress")}</h2></div><BookOpen className="text-gold-300" size={22} aria-hidden="true" /></div><p className="mt-4 text-sm leading-6 text-parchment-100/60">{courses.length} {t("learn.progress").toLowerCase()} courses are available in the CeloHT Academy.</p><div className="mt-6 border-t border-white/10 pt-5"><div className="flex items-center justify-between gap-4"><span className="text-xs text-parchment-100/48">{t("learn.progress")}</span><span className="font-mono text-xs text-parchment-100/65">{completedCourses.length} / {courses.length} complete</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gold-500 transition-[width]" style={{ width: `${courses.length ? completedCourses.filter((courseId) => courses.some((course) => course.id === courseId)).length / courses.length * 100 : 0}%` }} /></div><Link href="/learn" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">{t("overview.openLearn")} <ArrowUpRight size={15} aria-hidden="true" /></Link></div></section>
        </div>

        <section className="workspace-panel mt-5" aria-labelledby="activity-heading"><div className="flex items-start justify-between gap-4"><div><p className="section-kicker">{t("overview.activity")}</p><h2 id="activity-heading" className="mt-1 font-display text-xl font-semibold text-white">{t("overview.noActivity")}</h2></div><Link href="/wallet/activity" className="text-xs font-semibold text-gold-300">{t("overview.viewAll")}</Link></div><div className="mt-5 flex flex-col items-start gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-parchment-100/45"><Activity size={18} aria-hidden="true" /></div><div><p className="text-sm font-medium text-parchment-100/75">{t("overview.noActivity")}</p><p className="mt-1 text-xs leading-5 text-parchment-100/45">{t("overview.noActivityDescription")}</p></div></div></section>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-parchment-100/40"><span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden="true" /> {t("overview.communityFirst")}</span><Link href="/trust" className="inline-flex items-center gap-2 transition hover:text-gold-300"><ShieldCheck size={14} aria-hidden="true" /> {t("overview.trustCenter")}</Link></div>
      </div>
    </div>
  );
}

function BalanceItem({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg border border-white/10 bg-black/10 p-4"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment-100/42">{label}</p><p className="mt-2 font-mono text-xl text-white">{value}</p></div>;
}

function ActionButton({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return <Link href={href} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-300"><span aria-hidden="true">{icon}</span>{label}</Link>;
}

function trackModuleCardPointer(event: React.PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  card.style.setProperty("--card-pointer-x", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--card-pointer-y", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--card-rotate-x", `${((0.5 - y) * 4).toFixed(2)}deg`);
  card.style.setProperty("--card-rotate-y", `${((x - 0.5) * 4).toFixed(2)}deg`);
}

function resetModuleCardPointer(event: React.PointerEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  card.style.removeProperty("--card-pointer-x");
  card.style.removeProperty("--card-pointer-y");
  card.style.removeProperty("--card-rotate-x");
  card.style.removeProperty("--card-rotate-y");
}

function readProgress(address?: string): string[] {
  return getAcademyState(undefined, address?.toLowerCase() ?? "guest").completedCourseIds;
}

function subscribeProgress(onChange: () => void) {
  const notify = () => {
    progressCache.clear();
    onChange();
  };
  window.addEventListener("storage", notify);
  window.addEventListener("celoht-progress", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("celoht-progress", notify);
  };
}
