"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleAlert, UserRound, Users } from "lucide-react";
import { formatUnits } from "viem";
import {
  useAccount,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { ConnectWalletButton } from "@/ConnectWalletButton";
import {
  abis,
  erc20Abi,
  getContractAddress,
  getUsdmAddress,
  isContractDeployed,
} from "@/lib/contracts";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { celoSepolia } from "wagmi/chains";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useI18n } from "@/lib/i18n/context";

export default function AgentsPage() {
  const { t } = useI18n();
  const { address, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const wrongNetwork = isConnected && chainId !== celoSepolia.id;
  const registryAddress = getContractAddress(chainId, "CeloHTAgentRegistry");
  const usdmAddress = getUsdmAddress(chainId);
  const configured =
    isContractDeployed(chainId, "CeloHTAgentRegistry") && Boolean(usdmAddress);
  const agentId = useReadContract({
    address: registryAddress,
    abi: abis.CeloHTAgentRegistry,
    functionName: "agentIdOf",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address && registryAddress) },
  });
  const registrationFee = useReadContract({
    address: registryAddress,
    abi: abis.CeloHTAgentRegistry,
    functionName: "registrationFee",
    query: { enabled: Boolean(registryAddress) },
  });
  const agent = useReadContract({
    address: registryAddress,
    abi: abis.CeloHTAgentRegistry,
    functionName: "getAgent",
    args:
      typeof agentId.data === "bigint" && agentId.data > 0n
        ? [agentId.data]
        : undefined,
    query: { enabled: typeof agentId.data === "bigint" && agentId.data > 0n },
  });
  const allowance = useReadContract({
    address: usdmAddress,
    abi: erc20Abi,
    functionName: "allowance",
    args: address && registryAddress ? [address, registryAddress] : undefined,
    query: { enabled: Boolean(address && usdmAddress && registryAddress) },
  });
  const [approvalHash, setApprovalHash] = useState<`0x${string}`>();
  const [registrationHash, setRegistrationHash] = useState<`0x${string}`>();
  const [error, setError] = useState<string>();
  const { writeContractAsync, isPending } = useWriteContract();
  const approvalReceipt = useWaitForTransactionReceipt({ hash: approvalHash });
  const registrationReceipt = useWaitForTransactionReceipt({
    hash: registrationHash,
  });

  async function register() {
    if (chainId !== celoSepolia.id) {
      setError(
        t("wallet.wrongNetworkDescription"),
      );
      return;
    }
    if (
      !configured ||
      !registryAddress ||
      !usdmAddress ||
      typeof registrationFee.data !== "bigint" ||
      !isConnected
    )
      return;
    setError(undefined);
    try {
      if (approvalHash) {
        if (!approvalReceipt.isSuccess) return;
        setRegistrationHash(
          await writeContractAsync({
            chainId: celoSepolia.id,
            address: registryAddress,
            abi: abis.CeloHTAgentRegistry,
            functionName: "registerAgent",
          }),
        );
      } else if (
        allowance.data === undefined ||
        allowance.data < registrationFee.data
      ) {
        setApprovalHash(
          await writeContractAsync({
            chainId: celoSepolia.id,
            address: usdmAddress,
            abi: erc20Abi,
            functionName: "approve",
            args: [registryAddress, registrationFee.data],
          }),
        );
      } else {
        setRegistrationHash(
          await writeContractAsync({
            chainId: celoSepolia.id,
            address: registryAddress,
            abi: abis.CeloHTAgentRegistry,
            functionName: "registerAgent",
          }),
        );
      }
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message         : t("agents.registrationFailed"),
      );
    }
  }

  function resetRegistration() {
    setApprovalHash(undefined);
    setRegistrationHash(undefined);
    setError(undefined);
  }

  const id =
    typeof agentId.data === "bigint" && agentId.data > 0n
      ? agentId.data.toString()
      : undefined;
  const record = agent.data as
    readonly [bigint, `0x${string}`, bigint, boolean, boolean] | undefined;

  if (approvalReceipt.isError || registrationReceipt.isError) {
    return (
      <>
        <PageHero
          eyebrow={`CeloHT · ${t("agents.network")}`}
          title={t("agents.registrationFailed")}
          lead={t("agents.registrationFailedLead")}
        />
        <Section>
          <Card className="max-w-2xl">
            <CardHeader>
              <CircleAlert size={18} aria-hidden="true" />
              <CardTitle>{t("agents.transactionFailed")}</CardTitle>
            </CardHeader>
            <CardDescription>
              {approvalReceipt.isError
                ? t("agents.approvalRejected")
                : t("agents.registrationRejected")}
            </CardDescription>
            <Button className="mt-5" onClick={resetRegistration}>
              {t("agents.tryAgain")}
            </Button>
          </Card>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={`CeloHT · ${t("agents.network")}`}
        title={t("agents.registryTitle")}
        lead={t("agents.registryLead")}
      />
      <Section>
        <Link
          href="/agents/pilot"
          className="mb-5 inline-flex min-h-11 items-center rounded-lg border border-gold-500/30 px-4 py-2 text-sm font-semibold text-gold-300 hover:border-gold-300"
        >
          {t("agents.pilotLink")} →
        </Link>
        <Card className="max-w-2xl">
          <CardHeader>
            <Users size={18} aria-hidden="true" />
            <CardTitle>{t("agents.registryStatus")}</CardTitle>
          </CardHeader>
          <CardDescription>
            {!isConnected
              ? t("agents.connectRegistry")
              : !configured
                ? t("agents.registryUnavailable")
                : agentId.isLoading
                  ? t("agents.loadingRegistry")
                  : id
                    ? t("agents.agentIdActiveVerified", { id, active: record ? String(record[3]) : t("common.unavailable"), verified: record ? String(record[4]) : t("common.unavailable") })
                    : t("agents.notRegistered")}
          </CardDescription>
        </Card>
      </Section>
      <Section eyebrow={t("agents.registration")} title={t("agents.becomeAgent")}>
        <Card className="max-w-2xl">
          <CardHeader>
            <UserRound size={18} aria-hidden="true" />
            <CardTitle>{t("agents.registerSepolia")}</CardTitle>
          </CardHeader>
          <CardDescription>
            {t("agents.registrationDescription")}
          </CardDescription>
          {configured && (
            <p className="mt-4 text-sm">
              {t("agents.fee")}:{" "}
              {typeof registrationFee.data === "bigint"
                ? `${formatUnits(registrationFee.data, 18)} USDm`
                : t("common.unavailable")}
            </p>
          )}
          {!isConnected ? (
            <ConnectWalletButton />
          ) : wrongNetwork ? (
            <Button
              className="mt-5"
              onClick={() => switchChain({ chainId: celoSepolia.id })}
              disabled={isSwitching}
            >
              {isSwitching ? t("settings.switching") : t("agents.switchSepolia")}
            </Button>
          ) : id ? (
            <p className="mt-4 text-sm text-cyan-200">
              {t("agents.alreadyRegistered")}
            </p>
          ) : (
            <Button
              className="mt-5"
              onClick={register}
              disabled={
                !configured ||
                isPending ||
                Boolean(registrationHash) ||
                Boolean(approvalHash && !approvalReceipt.isSuccess)
              }
            >
              {isPending
                ? t("agents.confirmWallet")
                : approvalHash && approvalReceipt.isSuccess
                  ? t("agents.continueRegistration")
                  : t("agents.registerAgent")}
            </Button>
          )}
          {approvalHash && !approvalReceipt.isSuccess && (
            <p className="mt-3 text-sm">{t("agents.approvalPending")}</p>
          )}
          {approvalHash && approvalReceipt.isSuccess && !registrationHash && (
            <p className="mt-3 text-sm">
              {t("agents.approvalConfirmed")}
            </p>
          )}
          {registrationHash && !registrationReceipt.isSuccess && (
            <p className="mt-3 text-sm">
              {t("agents.registrationSubmitted")}
            </p>
          )}
          {registrationReceipt.isSuccess && (
            <p className="mt-3 text-sm text-cyan-200">
              {t("agents.registrationConfirmed")}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mt-3 flex items-center gap-2 text-sm text-red-300"
            >
              <CircleAlert size={15} aria-hidden="true" />
              {error}
            </p>
          )}
        </Card>
      </Section>
      <Section eyebrow={t("agents.dataBoundary")} title={t("agents.identityOffChain")}>
        <p className="max-w-2xl text-sm text-ink-soft dark:text-parchment-100/70">
          {t("agents.identityDescription")}
        </p>
      </Section>
    </>
  );
}
