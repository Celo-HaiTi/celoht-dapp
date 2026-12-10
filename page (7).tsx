"use client";

import { useEffect, useState } from "react";
import { useAccount, useReadContract } from "wagmi";
import { formatUnits, type Address } from "viem";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { abis, getContractAddress, getUsdmAddress, isContractDeployed } from "@/lib/contracts";
import { getBackendGovernance, isBackendConfigured, type BackendGovernance } from "@/lib/backend";
import { supportedNetworkConfig } from "@/lib/network/config";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useI18n } from "@/lib/i18n/context";

type GovernanceFeedState =
  | { walletAddress: Address | undefined; status: "ready"; data: BackendGovernance }
  | { walletAddress: Address | undefined; status: "error" };

export default function GovernancePage() {
  const { t } = useI18n();
  const { address, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const isSepolia = chainId === supportedNetworkConfig.id;
  const walletAddress = isConnected && isSepolia ? address : undefined;
  const governanceAddress = getContractAddress(chainId, "CeloHTGovernance");
  const configured = isContractDeployed(chainId, "CeloHTGovernance") && Boolean(getUsdmAddress(chainId));
  const participationFee = useReadContract({ address: governanceAddress, abi: abis.CeloHTGovernance, functionName: "participationFee", query: { enabled: configured } });
  const [feedState, setFeedState] = useState<GovernanceFeedState | null>(null);

  useEffect(() => {
    let active = true;

    getBackendGovernance(walletAddress)
      .then((result) => {
        const expectedGovernance = getContractAddress(supportedNetworkConfig.id, "CeloHTGovernance");
        const expectedUsdm = getUsdmAddress(supportedNetworkConfig.id);
        const deploymentMatches = result.contract.chainId === supportedNetworkConfig.id
          && result.contract.address.toLowerCase() === expectedGovernance?.toLowerCase()
          && result.contract.usdmAddress.toLowerCase() === expectedUsdm?.toLowerCase();

        if (!deploymentMatches) {
          throw new Error(t("governance.feedUnavailable"));
        }
        if (active) setFeedState({ walletAddress, status: "ready", data: result });
      })
      .catch(() => {
        if (active) setFeedState({ walletAddress, status: "error" });
      });

    return () => { active = false; };
  }, [walletAddress, t]);

  const backendConfigured = isBackendConfigured();
  const feedMatchesWallet = feedState !== null && feedState.walletAddress === walletAddress;
  const loading = !feedMatchesWallet;
  const feedError = feedMatchesWallet && feedState.status === "error";
  const governance = feedMatchesWallet && feedState.status === "ready" ? feedState.data : null;

  const proposalStatus = (status: string) =>
    status === "active" ? t("governance.for") :
    status === "pending" ? t("wallet.pending") :
    status === "passed" ? t("governance.yes") :
    status === "failed" || status === "rejected" ? t("governance.no") :
    status.replaceAll("_", " ");

  return <>
    <Breadcrumbs items={[{ label: t("governance.title") }]} />
    <PageHero
      eyebrow={t("governance.title")}
      title={t("governance.proposalFeed")}
      lead={t("governance.description")}
    />
    <Section eyebrow="Celo Sepolia" title={t("governance.proposalFeed")}>
      {!backendConfigured ? (
        <p role="status">{t("governance.apiUnavailable")}</p>
      ) : loading ? (
        <p role="status">{t("governance.loading")}</p>
      ) : feedError ? (
        <p role="alert">{t("governance.feedUnavailable")}</p>
      ) : governance?.proposals.length === 0 ? (
        <p role="status">{t("governance.noProposals")}</p>
      ) : governance ? (
        <div className="grid max-w-4xl gap-4">
          {governance.proposals.map((proposal) => (
            <Card key={proposal.id}>
              <CardHeader>
                <CardTitle>{proposal.title || `${t("governance.proposal")} ${proposal.onChainProposalId}`}</CardTitle>
                <CardDescription>
                  {t("governance.proposal")} {proposal.onChainProposalId} · {proposalStatus(proposal.status)}
                </CardDescription>
              </CardHeader>
              {proposal.description && <p className="text-sm text-ink-soft dark:text-parchment-100/70">{proposal.description}</p>}
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div><dt className="font-medium">{t("governance.proposer")}</dt><dd className="break-all">{proposal.proposer}</dd></div>
                <div><dt className="font-medium">{t("governance.votingPeriod")}</dt><dd><time dateTime={proposal.votingStartsAt}>{proposal.votingStartsAt}</time> - <time dateTime={proposal.votingEndsAt}>{proposal.votingEndsAt}</time></dd></div>
                <div><dt className="font-medium">{t("governance.for")}</dt><dd>{proposal.votes.for}</dd></div>
                <div><dt className="font-medium">{t("governance.against")}</dt><dd>{proposal.votes.against}</dd></div>
                <div><dt className="font-medium">{t("governance.abstain")}</dt><dd>{proposal.votes.abstain}</dd></div>
                <div><dt className="font-medium">{t("governance.finalized")}</dt><dd>{proposal.finalized ? t("governance.yes") : t("governance.no")}</dd></div>
              </dl>
              {proposal.walletVoteState && walletAddress && (
                <p className="mt-4 text-sm">{t("governance.walletVote")}: {proposal.walletVoteState.hasVoted ? t("governance.yes") : t("governance.no")}</p>
              )}
            </Card>
          ))}
        </div>
      ) : null}
    </Section>
    <Section eyebrow="Celo" title={t("governance.verifiedDeployment")}>
      <Card className="max-w-2xl">
        <CardHeader><CardTitle>CeloHT Governance</CardTitle></CardHeader>
        <CardDescription>
          Celo Sepolia · chain {supportedNetworkConfig.id} · {governance?.contract.address ?? getContractAddress(supportedNetworkConfig.id, "CeloHTGovernance") ?? "address unavailable"}
        </CardDescription>
        <p className="mt-3 text-sm text-ink-soft dark:text-parchment-100/70">
          {isConnected && !isSepolia
            ? t("governance.wrongNetwork")
            : `${t("governance.participationFee")}: ${configured && typeof participationFee.data === "bigint" ? `${formatUnits(participationFee.data, supportedNetworkConfig.tokens.usdm.decimals)} USDm` : t("common.unavailable")}.`}
        </p>
        <p className="mt-3 text-sm text-ink-soft dark:text-parchment-100/70">{t("governance.readOnly")}</p>
      </Card>
    </Section>
  </>;
}
