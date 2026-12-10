"use client";

import { BookOpen, Leaf, Users, WalletCards } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const nodes = [
  { label: "finance", icon: WalletCards, position: "node-finance" },
  { label: "learn", icon: BookOpen, position: "node-learn" },
  { label: "agents", icon: Users, position: "node-agents" },
  { label: "reforest", icon: Leaf, position: "node-reforest" },
];

export function EcosystemVisual() {
  const { t } = useI18n();
  const localizedNodes = nodes.map((node) => ({
    ...node,
    label: node.label === "finance"
      ? t("common.finance")
      : node.label === "learn"
        ? t("common.learn")
        : node.label === "agents"
          ? t("common.agents")
          : t("common.reforest"),
  }));
  return <div className="ecosystem-visual"><span className="ecosystem-line ecosystem-line-a" /><span className="ecosystem-line ecosystem-line-b" /><span className="ecosystem-line ecosystem-line-c" /><span className="ecosystem-core" />{localizedNodes.map(({ label, icon: Icon, position }) => <span key={label} className={`ecosystem-node ${position}`}><Icon size={14} aria-hidden="true" /><span>{label}</span></span>)}</div>;
}
