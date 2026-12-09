"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useI18n } from "@/lib/i18n/context";

export default function AcademyRouteRedirect() {
  const router = useRouter();
  const { t } = useI18n();

  useEffect(() => {
    router.replace("/learn/");
  }, [router]);

  return (
    <main className="app-shell min-h-[50vh] px-4 py-16 text-center">
      <p role="status" className="text-sm text-parchment-100/65">{t("common.loading")}</p>
      <Link href="/learn/" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold-300">
        {t("common.learn")}
      </Link>
    </main>
  );
}
