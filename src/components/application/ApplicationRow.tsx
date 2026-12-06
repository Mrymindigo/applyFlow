"use client";

import type { ReactNode } from "react";
import { BsThreeDots } from "react-icons/bs";

import StatusBadge from "@/components/application/StatusBadge";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { jobTypeLabel } from "@/utils/labels";
import type { Applications } from "@/types/applications";

const avatarColors = ["bg-avatar-1", "bg-avatar-2", "bg-avatar-3", "bg-avatar-4"];

/** Same company, same colour: derived from the name. */
function avatarColor(company: string) {
  const sum = [...company].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return avatarColors[sum % avatarColors.length];
}

interface ApplicationRowProps {
  application: Applications;
  onOpen: () => void;
  /** Replaces the default status badge (e.g. with an editable status). */
  status?: ReactNode;
}

/** One line of an applications list. Render it inside a <ul>. */
export default function ApplicationRow({ application, onOpen, status }: ApplicationRowProps) {
  const { dict } = useI18n();

  return (
    <li className="flex items-center gap-3 py-3">
      {/* The whole text area is a bigger click target; the ⋯ button below is the accessible control. */}
      <div className="flex min-w-0 flex-1 cursor-pointer items-center gap-3" onClick={onOpen}>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-text-primary ${avatarColor(application.company)}`}
        >
          {application.company.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-primary">
            {application.title || application.company}
          </p>
          <p className="truncate text-xs text-text-secondary">
            {[application.company, jobTypeLabel(dict, application.type), application.location]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </div>

      {status ?? <StatusBadge status={application.status} />}

      <button
        onClick={onOpen}
        aria-label={format(dict.applications.viewDetails, { name: application.company })}
        className="shrink-0 rounded-full p-2 text-text-secondary hover:bg-black/5"
      >
        <BsThreeDots size={16} />
      </button>
    </li>
  );
}