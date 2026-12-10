"use client";

import { ExternalLink, FileCode2, Globe2, Landmark, Network, RefreshCw, ShieldCheck } from "lucide-react";
import { celoSepolia } from "wagmi/chains";
import { useAccount, useBlockNumber } from "wagmi";
import { getContractAddress, getTreasuryAddress, getUsdmAddress, type ContractName } from "@/lib/contracts";
import { getExplorerUrlForChain } from "@/lib/network/config";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useI18n } from "@/lib/i18n/context";

export default function TrustCenterPage() {
  const { t } = useI18n();
  const contracts: { name: ContractName; purpose: string }[] = [
    { name: "CeloHTAgentRegistry", purpose: t("trust.agentRegistryPurpose") },
    { name: "CeloHTServicePayments", purpose: t("trust.servicePaymentsPurpose") },
    { name: "CeloHTEducation", purpose: t("trust.educationPurpose") },
    { name: "CeloHTReforestation", purpose: t("trust.reforestationPurpose") },
    { name: "CeloHTGovernance", purpose: t("trust.governancePurpose") },
  ];
  const { chain, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const block = useBlockNumber({ watch: false, query: { enabled: isConnected } });
  const networkSupported = chainId === celoSepolia.id;
  const usdmAddress = getUsdmAddress(celoSepolia.id);
  const treasuryAddress = getTreasuryAddress(celoSepolia.id);
  const configuredCount = contracts.filter(({ name }) => getContractAddress(chainId, name)).length;

  return (
    <div className="trust-shell min-h-[calc(100dvh-64px)] px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="trust-header">
          <div>
            <p className="section-kicker">CeloHT · {t("trust.title")}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t("trust.title")}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-parchment-100/62">{t("trust.description")}</p>
          </div>
          <div className="trust-readiness">
            <span className="trust-readiness-score">{configuredCount}/{contracts.length}</span>
            <div><p>{t("trust.contractsConfigured")}</p><small>{t("trust.evidence")}</small></div>
          </div>
        </header>
        <section className="trust-status-grid mt-7" aria-label={t("trust.infrastructureStatus")}>
          <StatusItem icon={<Globe2 size={18} />} label={t("trust.celoNetwork")} value={!isConnected ? t("trust.notConnected") : networkSupported ? chain?.name ?? t("trust.supported") : t("trust.unsupported")} />
          <StatusItem icon={<Network size={18} />} label={t("trust.rpcLatestBlock")} value={!isConnected ? t("trust.notConnected") : block.isLoading ? t("trust.checking") : block.error ? t("trust.unavailable") : block.data ? `${t("trust.operational")} · ${block.data}` : t("trust.unavailable")} />
          <StatusItem icon={<ShieldCheck size={18} />} label={t("trust.wallet")} value={isConnected ? t("trust.connected") : t("trust.disconnected")} />
          <StatusItem icon={<RefreshCw size={18} />} label={t("trust.backendIndexer")} value={t("trust.notConfigured")} />
        </section>
        <section className="trust-panel mt-7" aria-labelledby="contracts-heading">
          <PanelHeading icon={<FileCode2 size={18} />} title={t("trust.contractRegistry")} id="contracts-heading" />
          <p className="trust-muted">{t("trust.contractRegistryDescription")}</p>
          <div className="contract-list mt-5">{contracts.map(({ name, purpose }) => <ContractRow key={name} name={name} purpose={purpose} address={getContractAddress(celoSepolia.id, name)} chainId={celoSepolia.id} />)}</div>
        </section>
        <section className="trust-panel mt-5" aria-labelledby="usdm-heading">
          <PanelHeading icon={<Landmark size={18} />} title={t("trust.usdmVerification")} id="usdm-heading" />
          <p className="trust-muted">{t("trust.usdmDescription")}</p>
          <div className="trust-data-grid mt-5">
            <DataPoint label={t("trust.network")} value={chain?.name ?? t("trust.notConnected")} />
            <DataPoint label={t("trust.tokenStatus")} value={usdmAddress ? t("trust.configured") : t("trust.unavailable")} />
            <DataPoint label={t("trust.contractAddress")} value={usdmAddress ?? t("trust.unavailable")} mono />
            <DataPoint label={t("trust.treasurySafe")} value={treasuryAddress ?? t("trust.unavailable")} mono />
          </div>
          {usdmAddress && <a className="trust-link" href={`${explorerBase(celoSepolia.id)}/address/${usdmAddress}`} target="_blank" rel="noreferrer">{t("trust.viewUsdm")} <ExternalLink size={13} aria-hidden="true" /></a>}
          {treasuryAddress && <a className="trust-link ml-4" href={`${explorerBase(celoSepolia.id)}/address/${treasuryAddress}`} target="_blank" rel="noreferrer">{t("trust.viewTreasury")} <ExternalLink size={13} aria-hidden="true" /></a>}
        </section>
        <section className="trust-panel mt-5" aria-labelledby="boundary-heading">
          <PanelHeading icon={<ShieldCheck size={18} />} title={t("trust.securityBoundary")} id="boundary-heading" />
          <p className="trust-muted">{t("trust.securityDescription")}</p>
        </section>
      </div>
    </div>
  );
}

function PanelHeading({ icon, title, id }: { icon: React.ReactNode; title: string; id: string }) { return <div className="flex items-start gap-3"><span className="text-gold-300">{icon}</span><h2 id={id} className="font-display text-xl font-semibold text-white">{title}</h2></div>; }
function StatusItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) { return <div className="trust-status-item"><span className="trust-status-icon trust-tone-neutral">{icon}</span><div><p>{label}</p><strong>{value}</strong></div></div>; }
function DataPoint({ label, value, mono }: { label: string; value: string; mono?: boolean }) { return <div className="trust-data-point"><span>{label}</span><strong className={mono ? "break-all font-mono text-xs" : ""}>{value}</strong></div>; }
function ContractRow({ name, purpose, address, chainId }: { name: ContractName; purpose: string; address?: `0x${string}`; chainId: number }) {
  const { t } = useI18n();
  return (
    <div className="contract-row">
      <div><strong>{name}</strong><p>{purpose}</p></div>
      <div className="contract-address">
        {address ? (
          <>
            <span className="font-mono text-xs">{address}</span>
            <a className="trust-link" href={`${explorerBase(chainId)}/address/${address}`} target="_blank" rel="noreferrer">{t("trust.explorer")} <ExternalLink size={13} aria-hidden="true" /></a>
          </>
        ) : <span className="trust-unavailable">{t("trust.unavailable")}</span>}
      </div>
    </div>
  );
}
function explorerBase(chainId: number) { return getExplorerUrlForChain(chainId) ?? "https://celo-sepolia.blockscout.com"; }
