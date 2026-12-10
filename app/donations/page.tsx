"use client";

import { useState } from "react";
import { LoaderCircle, ShieldAlert, Sprout, Wallet } from "lucide-react";
import { parseUnits } from "viem";
import {
  useAccount,
  useReadContract,
  useReadContracts,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
  abis,
  erc20Abi,
  getContractAddress,
  getUsdmAddress,
} from "@/lib/contracts";
import { celoSepolia } from "wagmi/chains";
import { useWalletChainId } from "@/lib/web3/useWalletChainId";
import { useI18n } from "@/lib/i18n/context";

const explorerUrl = (hash: string) =>
  `https://celo-sepolia.blockscout.com/tx/${hash}`;

export default function DonationsPage() {
  const { t } = useI18n();
  const { address, isConnected } = useAccount();
  const chainId = useWalletChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const [amount, setAmount] = useState("10");
  const [approvalHash, setApprovalHash] = useState<`0x${string}`>();
  const [donationHash, setDonationHash] = useState<`0x${string}`>();
  const [error, setError] = useState<string>();
  const [simulationResult, setSimulationResult] = useState<string>();
  const reforestationAddress = getContractAddress(
    celoSepolia.id,
    "CeloHTReforestation",
  );
  const usdmAddress = getUsdmAddress(celoSepolia.id);
  const { writeContractAsync, isPending } = useWriteContract();
  const approvalReceipt = useWaitForTransactionReceipt({ hash: approvalHash });
  const donationReceipt = useWaitForTransactionReceipt({ hash: donationHash });
  const tokenReads = useReadContracts({
    contracts:
      usdmAddress && address
        ? [
            {
              address: usdmAddress,
              abi: erc20Abi,
              functionName: "balanceOf",
              args: [address],
            },
            {
              address: usdmAddress,
              abi: erc20Abi,
              functionName: "allowance",
              args: [address, reforestationAddress ?? usdmAddress],
            },
            { address: usdmAddress, abi: erc20Abi, functionName: "decimals" },
          ]
        : [],
    query: { enabled: Boolean(usdmAddress && address && reforestationAddress) },
  });
  const totalDonated = useReadContract({
    address: reforestationAddress,
    abi: abis.CeloHTReforestation,
    functionName: "totalDonated",
    query: { enabled: Boolean(reforestationAddress) },
  });
  const decimals =
    typeof tokenReads.data?.[2]?.result === "number"
      ? tokenReads.data[2].result
      : 18;
  let parsedAmount: bigint | undefined;
  try {
    parsedAmount = amount ? parseUnits(amount, decimals) : undefined;
  } catch {
    parsedAmount = undefined;
  }
  const balance = tokenReads.data?.[0]?.result as bigint | undefined;
  const allowance = tokenReads.data?.[1]?.result as bigint | undefined;
  const validAmount = parsedAmount !== undefined && parsedAmount > 0n;
  const sufficient =
    parsedAmount !== undefined &&
    parsedAmount > 0n &&
    balance !== undefined &&
    parsedAmount <= balance;
  const wrongNetwork = isConnected && chainId !== celoSepolia.id;
  const canDonate = Boolean(
    isConnected &&
    !wrongNetwork &&
    reforestationAddress &&
    usdmAddress &&
    validAmount &&
    sufficient &&
    !isPending &&
    (!approvalHash || approvalReceipt.isSuccess) &&
    !donationHash,
  );

  async function donate() {
    if (chainId !== celoSepolia.id) {
      setError(
        t("wallet.wrongNetworkDescription"),
      );
      return;
    }
    if (!canDonate || !parsedAmount || !usdmAddress || !reforestationAddress)
      return;
    setError(undefined);
    try {
      if (approvalHash) {
        setDonationHash(
          await writeContractAsync({
            chainId: celoSepolia.id,
            address: reforestationAddress,
            abi: abis.CeloHTReforestation,
            functionName: "donate",
            args: [parsedAmount],
          }),
        );
        return;
      }
      if (allowance === undefined || allowance < parsedAmount) {
        setApprovalHash(
          await writeContractAsync({
            chainId: celoSepolia.id,
            address: usdmAddress,
            abi: erc20Abi,
            functionName: "approve",
            args: [reforestationAddress, parsedAmount],
          }),
        );
        return;
      }
      setDonationHash(
        await writeContractAsync({
          chainId: celoSepolia.id,
          address: reforestationAddress,
          abi: abis.CeloHTReforestation,
          functionName: "donate",
          args: [parsedAmount],
        }),
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : t("errors.tryAgain"),
      );
    }
  }

  function resetTransaction() {
    setApprovalHash(undefined);
    setDonationHash(undefined);
    setError(undefined);
  }

  function simulateDonation() {
    if (!validAmount) return;
    const message = `${t("donation.simulation")}: ${amount} USDm — ${t("donation.simulationDescription")}`;
    setSimulationResult(message);
  }

  return (
    <>
      <Breadcrumbs
        items={[{ label: t("donation.impact") }, { label: t("donation.supportReforestation") }]}
      />
      <PageHero
        eyebrow={`${t("donation.impact")} · ${t("common.reforest")}`}
        title={t("donation.title")}
        lead={t("donation.description")}
      />
      <Section eyebrow={t("donation.safeTest")} title={t("donation.tryExperience")}>
        <Card className="max-w-2xl">
          <CardHeader>
            <Sprout size={18} aria-hidden="true" />
            <CardTitle>{t("donation.simulation")}</CardTitle>
          </CardHeader>
          <CardDescription>
            {t("donation.simulationDescription")}
          </CardDescription>
          <div className="mt-5 flex flex-wrap gap-2">
            {["1", "5", "10", "25"].map((preset) => (
              <Button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
              >
                {preset} USDm
              </Button>
            ))}
          </div>
          <Button
            className="mt-4"
            type="button"
            onClick={simulateDonation}
            disabled={!validAmount}
          >
            {t("donation.prepareSimulation")}
          </Button>
          {simulationResult && (
            <p
              className="mt-4 rounded-lg border border-gold-500/20 bg-gold-500/5 p-3 text-sm text-gold-300"
              role="status"
            >
              {simulationResult}
            </p>
          )}
        </Card>
      </Section>
      <Section eyebrow={t("common.finance")} title={t("donation.chooseContribution")}>
        {!reforestationAddress || !usdmAddress ? (
          <Card>
            <CardHeader>
              <ShieldAlert size={18} aria-hidden="true" />
              <CardTitle>{t("donation.unavailable")}</CardTitle>
            </CardHeader>
            <CardDescription>
              {t("donation.contractUnavailable")}
            </CardDescription>
          </Card>
        ) : wrongNetwork ? (
          <Card>
            <CardHeader>
              <ShieldAlert size={18} aria-hidden="true" />
              <CardTitle>{t("donation.switchSepolia")}</CardTitle>
            </CardHeader>
            <CardDescription>
              This deployed CeloHT integration is available on Celo Sepolia.
            </CardDescription>
            <Button
              className="mt-4"
              onClick={() => switchChain({ chainId: celoSepolia.id })}
              disabled={isSwitching}
            >
              {isSwitching ? t("donation.switching") : t("donation.switchSepolia")}
            </Button>
          </Card>
        ) : !isConnected ? (
          <Card>
            <CardHeader>
              <Wallet size={18} aria-hidden="true" />
              <CardTitle>{t("donation.connectWallet")}</CardTitle>
            </CardHeader>
            <CardDescription>
              {t("donation.walletDescription")}
            </CardDescription>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card>
              <CardHeader>
                <Sprout size={18} aria-hidden="true" />
                <CardTitle>{t("donation.contribution")}</CardTitle>
              </CardHeader>
              <CardDescription>
                {t("donation.contributionDescription")}
              </CardDescription>
              <label
                htmlFor="donation-amount"
                className="mt-6 block text-sm font-medium"
              >
                {t("donation.amount")}
              </label>
              <input
                id="donation-amount"
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={Boolean((approvalHash && !approvalReceipt.isSuccess) || donationHash)}
                className="mt-2 w-full rounded-xl border border-navy-700/15 bg-transparent px-3 py-3 text-sm"
              />
              <p className="mt-2 text-xs">
                {t("wallet.availableLabel")}:{" "}
                {balance === undefined
                  ? t("common.loading")
                  : `${Number(balance) / 10 ** decimals} USDm`}
              </p>
              {amount && !validAmount && (
                <p role="alert" className="mt-2 text-sm text-red-700">
                  {t("donation.invalidAmount")}
                </p>
              )}
              {validAmount && !sufficient && (
                <p role="alert" className="mt-2 text-sm text-red-700">
                  {t("donation.insufficientBalance")}
                </p>
              )}
              <Button
                className="mt-5 w-full"
                onClick={donate}
                disabled={!canDonate}
              >
                {isPending ? (
                  <>
                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                      aria-hidden="true"
                    />{" "}
                    {t("wallet.confirmInWallet")}
                  </>
                ) : (
                  approvalHash && approvalReceipt.isSuccess
                    ? t("donation.continue")
                    : t("donation.donate")
                )}
              </Button>
              {error && (
                <p role="alert" className="mt-3 text-sm text-red-700">
                  {error}
                </p>
              )}
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("donation.status")}</CardTitle>
              </CardHeader>
              <CardDescription>
                {approvalReceipt.isError ? (
                  t("donation.approvalFailed")
                ) : donationReceipt.isError ? (
                  t("donation.failed")
                ) : approvalHash && !approvalReceipt.isSuccess ? (
                  t("donation.approvalPending")
                ) : approvalHash && approvalReceipt.isSuccess && !donationHash ? (
                  t("donation.approvalConfirmed")
                ) : donationHash && !donationReceipt.isSuccess ? (
                  t("donation.submittedPending")
                ) : donationReceipt.isSuccess && donationHash ? (
                  <>
                    <span className="font-semibold">
                      {t("donation.confirmed")}
                    </span>{" "}
                    <a
                      className="underline"
                      href={explorerUrl(donationHash)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("wallet.viewTransaction")}
                    </a>
                  </>
                ) : (
                  `${t("donation.totalRecorded")}: ${totalDonated.data === undefined ? t("common.loading") : `${Number(totalDonated.data) / 10 ** decimals} USDm`}`
                )}
              </CardDescription>
              {(approvalReceipt.isError || donationReceipt.isError) && (
                <Button className="mt-4" onClick={resetTransaction}>
                  {t("errors.tryAgain")}
                </Button>
              )}
            </Card>
          </div>
        )}
      </Section>
    </>
  );
}
