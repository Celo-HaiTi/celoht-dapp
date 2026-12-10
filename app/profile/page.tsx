"use client";

import { useState } from "react";
import { Check, Copy, GraduationCap, ShieldCheck, Users, WalletCards } from "lucide-react";
import { useAccount, useBalance, useReadContract } from "wagmi";
import { ConnectWalletButton } from "@/ConnectWalletButton";
import { abis, getContractAddress, getUsdmAddress, isContractDeployed } from "@/lib/contracts";
import { formatTokenAmount, shortenAddress } from "@/lib/utils";
import { useUsdmBalance } from "@/lib/web3/useUsdmBalance";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useI18n } from "@/lib/i18n/context";

export default function ProfilePage() {
  const { t } = useI18n();
  const { address, chain, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const [copied, setCopied] = useState(false);
  const usdmAddress = getUsdmAddress(chainId);
  const agentAddress = getContractAddress(chainId, "CeloHTAgentRegistry");
  const educationAddress = getContractAddress(chainId, "CeloHTEducation");
  const celoBalance = useBalance({ address, query: { enabled: Boolean(address) } });
  const usdmBalance = useUsdmBalance(address, chainId);
  const agentId = useReadContract({ address: agentAddress, abi: abis.CeloHTAgentRegistry, functionName: "agentIdOf", args: address ? [address] : undefined, query: { enabled: Boolean(address && isContractDeployed(chainId, "CeloHTAgentRegistry")) } });
  const eligiblePayments = useReadContract({ address: educationAddress, abi: abis.CeloHTEducation, functionName: "eligiblePayments", args: address ? [address] : undefined, query: { enabled: Boolean(address && isContractDeployed(chainId, "CeloHTEducation")) } });

  async function copyAddress() { if (!address) return; await navigator.clipboard.writeText(address); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
  const registeredAgent = typeof agentId.data === "bigint" && agentId.data > 0n;

  return <div className="profile-shell min-h-[calc(100dvh-64px)] px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-8"><div className="mx-auto max-w-7xl"><header className="profile-header"><div><p className="section-kicker">CeloHT · {t("profile.accountCenter")}</p><h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t("profile.title")}</h1><p className="mt-2 text-sm text-parchment-100/58">{t("profile.description")}</p></div>{!isConnected && <ConnectWalletButton />}</header>{!isConnected || !address ? <section className="profile-connect mt-7"><WalletCards size={24} className="text-gold-300" aria-hidden="true" /><div><h2 className="font-display text-xl font-semibold text-white">{t("profile.connectTitle")}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-parchment-100/58">{t("profile.connectDescription")}</p></div><ConnectWalletButton /></section> : <><section className="identity-panel mt-7"><div className="identicon" aria-hidden="true">{address.slice(2, 4).toUpperCase()}</div><div className="min-w-0 flex-1"><p className="section-kicker">{t("profile.walletIdentity")}</p><h2 className="mt-1 font-display text-2xl font-semibold text-white">{t("profile.celohtUser")}</h2><div className="mt-2 flex flex-wrap items-center gap-2"><span className="break-all font-mono text-sm text-parchment-100/72">{shortenAddress(address, 6)}</span><button type="button" onClick={copyAddress} className="profile-icon-button" aria-label={copied ? t("profile.addressCopied") : t("profile.copyAddress")}>{copied ? <Check size={14} /> : <Copy size={14} />}</button><span className="profile-copy-state" role="status">{copied ? t("common.copied") : t("profile.publicAddress")}</span></div></div><div className="identity-state"><span className="status-dot status-dot-live" /> {t("profile.connected")}<p>{chain?.name ?? `Chain ${chainId}`}</p></div></section><div className="profile-grid mt-5"><section className="profile-panel"><PanelTitle icon={<WalletCards size={18} />} eyebrow={t("profile.balances")} title={t("profile.liveAssets")} /><Asset label="CELO" value={celoBalance.error ? t("common.unavailable") : formatTokenAmount(celoBalance.data?.value ?? 0n, celoBalance.data?.decimals ?? 18)} detail={t("profile.nativeAsset")} /><Asset label="USDm" value={!usdmAddress || usdmBalance.error ? t("common.unavailable") : formatTokenAmount(usdmBalance.data?.value ?? 0n, usdmBalance.data?.decimals ?? 18)} detail={t("profile.officialToken")} /></section><section className="profile-panel"><PanelTitle icon={<Users size={18} />} eyebrow={t("agentPilot.network")} title={t("profile.registryStatus")} /><Detail label={t("profile.agentId")} value={agentId.isLoading ? t("profile.loading") : registeredAgent ? agentId.data!.toString() : t("profile.notRegistered")} /><Detail label={t("profile.source")} value={agentAddress ? "CeloHTAgentRegistry" : t("common.unavailable")} /><p className="mt-4 text-xs leading-5 text-parchment-100/45">{t("profile.registryNote")}</p></section><section className="profile-panel"><PanelTitle icon={<GraduationCap size={18} />} eyebrow={t("common.learn")} title={t("profile.certificateEligibility")} /><Detail label={t("profile.paidEligibility")} value={eligiblePayments.isLoading ? t("profile.loading") : eligiblePayments.data == null ? t("common.unavailable") : String(eligiblePayments.data)} /><Detail label={t("profile.source")} value={educationAddress ? "CeloHTEducation" : t("common.unavailable")} /><p className="mt-4 text-xs leading-5 text-parchment-100/45">{t("profile.eligibilityNotCertificate")}</p></section></div><section className="profile-security mt-5"><ShieldCheck size={18} className="text-cyan-300" aria-hidden="true" /><div><h2 className="text-sm font-semibold text-white">{t("profile.securityBoundary")}</h2><p className="mt-1 text-xs leading-5 text-parchment-100/52">{t("profile.securityDescription")}</p></div></section></>}</div></div>;
}

function PanelTitle({ icon, eyebrow, title }: { icon: React.ReactNode; eyebrow: string; title: string }) { return <div className="mb-5 flex items-start gap-3"><span className="text-gold-300">{icon}</span><div><p className="section-kicker">{eyebrow}</p><h2 className="mt-1 font-display text-lg font-semibold text-white">{title}</h2></div></div>; }
function Asset({ label, value, detail }: { label: string; value: string; detail: string }) { return <div className="profile-asset"><span className="asset-symbol">{label[0]}</span><div><strong>{label}</strong><small>{detail}</small></div><b>{value}</b></div>; }
function Detail({ label, value }: { label: string; value: string }) { return <div className="profile-detail"><span>{label}</span><strong>{value}</strong></div>; }
