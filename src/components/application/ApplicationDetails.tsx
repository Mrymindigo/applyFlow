"use client";

import StatusBadge from "@/components/application/StatusBadge";
import { useI18n } from "@/context/LocaleContext";
import { formatDate, formatDateTime } from "@/utils/date";
import { jobTypeLabel } from "@/utils/labels";
import { sourceLabel } from "@/utils/applicationSearch";
import type { Applications } from "@/types/applications";

/** Read-only details of one application. Render it inside a <Modal>. */
export default function ApplicationDetails({
  application,
}: {
  application: Applications;
}) {
  const { dict, locale } = useI18n();
  const d = dict.details;

  const rows: [string, string][] = [
    [d.position, application.title || "—"],
    [d.company, application.company],
    [d.type, jobTypeLabel(dict, application.type) || "—"],
    [d.location, application.location || "—"],
    [d.appliedOn, formatDate(application.appliedAt, locale)],
    [d.source, sourceLabel(dict, application) || "—"],
  ];

  return (
    <dl className="flex flex-col gap-3 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4">
          <dt className="text-text-secondary">{k}</dt>
          <dd className="text-end font-medium text-text-primary">{v}</dd>
        </div>
      ))}

      <div className="flex items-center justify-between gap-4">
        <dt className="text-text-secondary">{d.status}</dt>
        <dd>
          <StatusBadge status={application.status} />
        </dd>
      </div>

      {application.interviews.length > 0 && (
        <div className="border-t border-text-muted pt-3">
          <dt className="mb-2 text-text-secondary">{dict.form.interviewSchedule}</dt>
          <dd className="flex flex-col gap-2">
            {application.interviews.map((interview) => (
              <div key={interview.id} className="rounded-xl bg-primary-light/60 p-3">
                <p className="font-medium text-text-primary">{formatDateTime(interview.at, locale)}</p>
                {interview.kind && <p className="mt-1 text-xs text-text-secondary">{interview.kind}</p>}
                {interview.link && (
                  <a href={interview.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-medium text-primary hover:underline">
                    {dict.common.openMeeting}
                  </a>
                )}
              </div>
            ))}
          </dd>
        </div>
      )}

      {application.notes && (
        <div>
          <dt className="mb-1 text-text-secondary">{d.notes}</dt>
          <dd className="text-text-primary">{application.notes}</dd>
        </div>
      )}

      {/* Status history, newest first */}
      <div className="border-t border-text-muted pt-3">
        <dt className="mb-2 text-text-secondary">{d.history}</dt>
        <dd>
          <ol className="flex flex-col gap-2">
            {[...application.statusHistory].reverse().map((h, i) => (
              <li key={`${h.status}-${h.at}-${i}`} className="flex items-center justify-between gap-4">
                <StatusBadge status={h.status} />
                <span className="text-xs text-text-secondary">{formatDate(h.at, locale)}</span>
              </li>
            ))}
          </ol>
        </dd>
      </div>
    </dl>
  );
}
