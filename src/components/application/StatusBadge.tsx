"use client";

import { useI18n } from "@/context/LocaleContext";
import type { ApplicationStatus } from "@/types/applications";

export const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-status-applied-bg text-status-applied",
  Interview: "bg-status-interview-bg text-status-interview",
  Offer: "bg-status-offer-bg text-status-offer",
  Rejected: "bg-status-rejected-bg text-status-rejected",
};

export default function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { dict } = useI18n();
  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {dict.status[status]}
    </span>
  );
}
