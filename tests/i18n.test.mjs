import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  detectInitialLanguage,
  isLanguage,
  languageFromLocale,
  readStoredLanguage,
} from "../lib/i18n/runtime.mjs";
import { entityDeduplicationKey, securityDeduplicationKey, transactionDeduplicationKey } from "../lib/notifications/dedupe.mjs";

function storageWith(value) {
  return { getItem: () => value };
}

test("defaults to Kreyòl when there is no preference", () => {
  assert.equal(DEFAULT_LANGUAGE, "ht");
  assert.equal(detectInitialLanguage(undefined, []), "ht");
});

test("validates supported language values", () => {
  assert.equal(isLanguage("ht"), true);
  assert.equal(isLanguage("en"), true);
  assert.equal(isLanguage("fr"), true);
  assert.equal(isLanguage("es"), true);
  assert.equal(isLanguage("pt-BR"), true);
  assert.equal(isLanguage("de"), false);
  assert.equal(isLanguage("English"), false);
});

test("maps browser locale variants", () => {
  assert.equal(languageFromLocale("ht-HT"), "ht");
  assert.equal(languageFromLocale("en-US"), "en");
  assert.equal(languageFromLocale("fr-CA"), "fr");
  assert.equal(languageFromLocale("es-DO"), "es");
  assert.equal(languageFromLocale("pt-BR"), "pt-BR");
});

test("stored language has priority over browser locale", () => {
  assert.equal(readStoredLanguage(storageWith("fr")), "fr");
  assert.equal(detectInitialLanguage(storageWith("es"), ["en-US"]), "es");
  assert.equal(detectInitialLanguage(storageWith("invalid"), ["en-US"]), "ht");
});

test("uses the stable storage key", () => {
  assert.equal(LANGUAGE_STORAGE_KEY, "celoht.language");
});

test("every supported language has a complete explicit translation table", () => {
  const languages = ["ht", "en", "fr", "es", "pt-BR"];
  const keyPattern = /^  "([^"]+)":/gm;

  const keySets = Object.fromEntries(languages.map((language) => {
    const fileName = language === "pt-BR" ? "pt-BR" : language;
    const source = readFileSync(new URL(`../lib/i18n/translations/${fileName}.ts`, import.meta.url), "utf8");
    const keys = [...source.matchAll(keyPattern)].map((match) => match[1]);
    return [language, new Set(keys)];
  }));

  const referenceKeys = keySets.ht;
  for (const language of languages) {
    assert.equal(keySets[language].size, referenceKeys.size, `${language} has a missing or duplicate translation key`);
    for (const key of referenceKeys) {
      assert.equal(keySets[language].has(key), true, `${language} is missing ${key}`);
    }
  }
});

test("dictionary exports contain no duplicate keys", () => {
  const languages = ["ht", "en", "fr", "es", "pt-BR"];
  for (const language of languages) {
    const fileName = language === "pt-BR" ? "pt-BR" : language;
    const source = readFileSync(new URL(`../lib/i18n/translations/${fileName}.ts`, import.meta.url), "utf8");
    const keys = [...source.matchAll(/^  "([^"]+)":/gm)].map((match) => match[1]);
    assert.equal(new Set(keys).size, keys.length, `${language} contains duplicate translation keys`);
  }
});

test("pilot interface copy is translated instead of falling back to English", () => {
  const languages = ["ht", "en", "fr", "es", "pt-BR"];
  const fileFor = (language) => language === "pt-BR" ? "pt-BR" : language;
  const entries = Object.fromEntries(languages.map((language) => {
    const source = readFileSync(new URL(`../lib/i18n/translations/${fileFor(language)}.ts`, import.meta.url), "utf8");
    const dictionary = Object.fromEntries([...source.matchAll(/^  "([^"]+)": "([^"]*)",?$/gm)].map((match) => [match[1], match[2]]));
    return [language, dictionary];
  }));
  const pilotKeys = Object.keys(entries.en).filter((key) => key.startsWith("pilot."));

  for (const language of languages.filter((code) => code !== "en")) {
    for (const key of pilotKeys) {
      assert.notEqual(entries[language][key], entries.en[key], `${language} has untranslated pilot copy for ${key}`);
    }
  }
});

test("wallet connection copy is translated instead of falling back to English", () => {
  const languages = ["ht", "en", "fr", "es", "pt-BR"];
  const fileFor = (language) => language === "pt-BR" ? "pt-BR" : language;
  const entries = Object.fromEntries(languages.map((language) => {
    const source = readFileSync(new URL(`../lib/i18n/translations/${fileFor(language)}.ts`, import.meta.url), "utf8");
    const dictionary = Object.fromEntries([...source.matchAll(/^  "([^"]+)": "([^"]*)",?$/gm)].map((match) => [match[1], match[2]]));
    return [language, dictionary];
  }));
  const walletKeys = [
    "wallet.openDetails",
    "wallet.disconnecting",
    "wallet.disconnectWallet",
    "wallet.connectedThrough",
    "wallet.supportedNetworkOnly",
    "wallet.unsupportedNetworkMessage",
    "wallet.networkSwitchRejected",
    "wallet.connectionExpired",
    "wallet.sessionNotApproved",
    "wallet.projectOriginCheck",
    "wallet.miniPayUnavailable",
    "wallet.miniPayConnectorUnavailable",
    "wallet.browserConnectorUnavailable",
    "wallet.copyAddressFailed",
    "wallet.connectedWalletLabel",
    "wallet.connecting",
    "wallet.approvalPrompt",
    "wallet.walletConnectDescription",
    "wallet.walletConnectUnavailable",
    "wallet.invalidProjectId",
    "wallet.projectIdConflict",
    "wallet.projectIdRequired",
    "wallet.valoraConfiguration",
    "wallet.valoraDisclaimer",
    "wallet.miniPayInAppDescription",
    "wallet.miniPayOpenDescription",
    "wallet.browserWallet",
    "wallet.browserWalletDescription",
    "wallet.connectionStatus",
    "wallet.statusDisconnected",
    "wallet.statusConnecting",
    "wallet.statusConnected",
    "wallet.statusWrongNetwork",
    "wallet.statusReconnecting",
    "wallet.statusDisconnecting",
    "wallet.statusError",
    "wallet.celoForGas",
  ];

  for (const language of languages.filter((code) => code !== "en")) {
    for (const key of walletKeys) {
      assert.notEqual(entries[language][key], entries.en[key], `${language} has untranslated wallet copy for ${key}`);
    }
  }
});

test("key localized routes contain no known English-only UI literals", () => {
  const paths = [
    "ConnectWalletButton.tsx",
    "Breadcrumbs.tsx",
    "BalanceDisplay.tsx",
    "Skeleton.tsx",
    "Dialog.tsx",
    "not-found.tsx",
    "app/donations/page.tsx",
    "app/learn/page.tsx",
    "app/settings/page.tsx",
    "app/certificates/page.tsx",
    "app/exchange/page.tsx",
    "app/trust/page.tsx",
    "app/wallet/page.tsx",
    "app/about/page.tsx",
    "app/privacy/page.tsx",
    "app/terms/page.tsx",
    "app/agents/page.tsx",
    "page (7).tsx",
    "page (3).tsx",
    "app/pilot/page.tsx",
    "app/admin/academy/page.tsx",
    "app/trust/page.tsx",
    "app/reforestation/page.tsx",
    "app/settings/page.tsx",
    "app/wallet/activity/page.tsx",
  ];
  const forbidden = [
    "Testnet wallet",
    "Connect your wallet to continue",
    "Transaction history",
    "Copy address",
    "Share address",
    "Server issued",
    "On-chain eligibility",
    "Trust Center",
    "Exchange unavailable",
    "Pilot operations",
    "Controlled pilot authentication",
    "Published course catalog",
    "Sign in securely",
    "No published courses are available",
    "Open Celo Sepolia contribution flow",
    "No indexed transactions were returned",
    "Review operations",
    "Checking administrator identity",
    "Back to Academy",
    "Agent registration and status",
    "View explorer",
    "Léogâne Watershed Pilot",
    "Unknown network",
    "Celo network",
    "Operational",
    "Open wallet details",
    "Disconnect wallet",
    "Connected through",
    "This wallet is on an unsupported network",
    "Switching...",
    "The connection request expired",
    "Unable to copy the address",
    "Connected wallet",
    "Wallet approvals happen in your selected wallet",
    "Scan a QR code or choose a compatible mobile wallet",
    "Connection status:",
    "CELO (for gas)",
    "aria-label=\"Breadcrumb\"",
    "aria-label=\"Loading\"",
    "USDm unavailable on this network",
    "This page isn’t on-chain either",
    "Back to dashboard",
    "Visit Help Center",
    "CeloHT Academy",
    "CeloHT dApp",
  ];
  for (const path of paths) {
    const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
    for (const literal of forbidden) {
      assert.equal(source.includes(literal), false, `${path} contains English-only literal: ${literal}`);
    }
  }
});

test("notification deduplication keys are deterministic and normalized", () => {
  assert.equal(transactionDeduplicationKey(11142220, "0xABC", "confirmed"), "tx:11142220:0xabc:confirmed");
  assert.equal(transactionDeduplicationKey(11142220, "0xABC", "confirmed"), transactionDeduplicationKey(11142220, "0xabc", "confirmed"));
  assert.equal(securityDeduplicationKey("0xABC", "wrong_network"), "security:0xabc:wrong_network");
  assert.equal(entityDeduplicationKey("agent_activity", "agent-1", "0xABC"), "agent_activity:agent-1:0xabc");
});