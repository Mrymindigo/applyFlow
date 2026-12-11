
"use client";

import { useState } from "react";
import { FiChevronDown, FiCheck } from "react-icons/fi";

import { statusStyles } from "@/components/application/StatusBadge";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { useApplications } from "@/hooks/useApplications";
import {
  APPLICATION_STATUSES,
  type Applications,
  type ApplicationStatus,
} from "@/types/applications";

export default function StatusSelect({
  application,
}: {
  application: Applications;
}) {
  const { dict } = useI18n();
  const { updateStatus } = useApplications();

  const [isOpen, setIsOpen] = useState(false);

  const currentStatus = application.status;

  const handleStatusChange = (status: ApplicationStatus) => {
    updateStatus(application.id, status);
    setIsOpen(false);
  };

  return (
    <div
      className="relative shrink-0"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Trigger */}
      <button
        type="button"
        aria-label={format(dict.applications.changeStatus, {
          name: application.company,
        })}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium outline-none transition-all focus-visible:ring-2 focus-visible:ring-primary ${statusStyles[currentStatus]}`}
      >
        <span>{dict.status[currentStatus]}</span>

        <FiChevronDown
          size={13}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Outside click overlay */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-full z-20 mt-2 min-w-36 rounded-xl border border-border bg-white p-1.5 shadow-lg dark:bg-gray-900">
            {APPLICATION_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => handleStatusChange(status)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <span
                  className={`rounded-full px-2.5 py-1 font-medium ${statusStyles[status]}`}
                >
                  {dict.status[status]}
                </span>

                {currentStatus === status && (
                  <FiCheck size={14} className="shrink-0 text-primary" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

