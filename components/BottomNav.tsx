"use client";

import Link from "next/link";
import { BookOpen, Leaf, ShieldCheck, Users, WalletCards } from "lucide-react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";

const items = [
  { label: "wallet", href: "/wallet", icon: WalletCards },
  { label: "learn", href: "/learn", icon: BookOpen },
  { label: "agents", href: "/agents", icon: Users },
  { label: "governance", href: "/governance", icon: ShieldCheck },
  { label: "reforest", href: "/reforestation", icon: Leaf },
];

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useI18n();
  const labels = {
    wallet: t("common.wallet"),
    learn: t("common.learn"),
    agents: t("common.agents"),
    governance: t("navigation.governance"),
    reforest: t("common.reforest"),
  };

  return (
    <nav aria-label={t("navigation.mobile")} className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {items.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
          return <li key={href}><Link href={href} aria-current={active ? "page" : undefined} className={`mobile-nav-item ${label === "wallet" ? "mobile-nav-primary" : ""} ${active ? "mobile-nav-active" : ""}`}><Icon size={18} strokeWidth={active ? 2.4 : 1.8} aria-hidden="true" /><span>{labels[label as keyof typeof labels]}</span></Link></li>;
        })}
      </ul>
    </nav>
  );
}