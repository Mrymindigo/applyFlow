"use client";

import { statusStyles } from "@/components/application/StatusBadge";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { useApplications } from "@/hooks/useApplications";
import { APPLICATION_STATUSES, type Applications, type ApplicationStatus } from "@/types/applications";

/** A status badge you can click to change the status in place (the most common action in a job search). */
export default function StatusSelect({ application }: { application: Applications }) {
  const { dict } = useI18n();
  const { updateStatus } = useApplications();

  return (
    <select
      value={application.status}
      onChange={(e) => updateStatus(application.id, e.target.value as ApplicationStatus)}
      onClick={(e) => e.stopPropagation()}
      aria-label={format(dict.applications.changeStatus, { name: application.company })}
      className={`shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary ${statusStyles[application.status]}`}
    >
      {APPLICATION_STATUSES.map((s) => (
        <option key={s} value={s}>{dict.status[s]}</option>
      ))}
    </select>
  );
}
