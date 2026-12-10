"use client";

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { useI18n } from "@/lib/i18n/context";

/** A loading placeholder. Respects prefers-reduced-motion via globals.css. */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { t } = useI18n();
  return (
    <div
      role="status"
      aria-label={t("common.loading")}
      className={cn("celoht-skeleton rounded-[var(--celoht-radius-sm)]", className)}
      {...props}
    />
  );
}
