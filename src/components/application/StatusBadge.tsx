import type { ApplicationStatus } from "@/types/applicatons";

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-status-applied-bg text-status-applied",
  Interview: "bg-status-interview-bg text-status-interview",
  Offer: "bg-status-offer-bg text-status-offer",
  Rejected: "bg-status-rejected-bg text-status-rejected",
};

export default function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
