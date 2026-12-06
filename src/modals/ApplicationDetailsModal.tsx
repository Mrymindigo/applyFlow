"use client";

import { useState } from "react";

import ApplicationDetails from "@/components/application/ApplicationDetails";
import ApplicationForm from "@/components/application/ApplicationForm";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { useApplications } from "@/hooks/useApplications";
import Modal from "@/shared/Modal";
import { todayISO } from "@/utils/date";

type Mode = "view" | "edit" | "confirmDelete";

interface Props {
  /** An id (not the object) so the modal always shows the latest saved data. */
  applicationId: string;
  onClose: () => void;
}

/**
 * Details of one application with Edit and Delete actions at the bottom.
 * One modal, three modes, so the dialog never closes and reopens while you work.
 * Deleting asks for confirmation inside the modal (window.confirm cannot be styled or translated).
 */
export default function ApplicationDetailsModal({ applicationId, onClose }: Props) {
  const { dict } = useI18n();
  const { applications, updateApplication, deleteApplication } = useApplications();
  const [mode, setMode] = useState<Mode>("view");

  const application = applications.find((a) => a.id === applicationId);
  if (!application) return null; // deleted (possibly from another tab)

  const a = dict.applications;
  const buttonBase = "flex-1 rounded-full px-5 py-2.5 text-sm font-medium transition";

  if (mode === "edit") {
    return (
      <Modal title={a.editTitle} onClose={onClose}>
        <ApplicationForm
          initial={application}
          defaultDate={todayISO()}
          submitLabel={dict.common.save}
          onCancel={() => setMode("view")}
          onSubmit={(data) => {
            updateApplication(application.id, data);
            setMode("view");
          }}
        />
      </Modal>
    );
  }

  if (mode === "confirmDelete") {
    return (
      <Modal
        title={a.deleteTitle}
        onClose={onClose}
        footer={
          <div className="flex gap-2">
            <button onClick={() => setMode("view")} className={`${buttonBase} bg-black/5 text-text-primary hover:bg-black/10`}>
              {dict.common.cancel}
            </button>
            <button
              onClick={() => {
                deleteApplication(application.id);
                onClose();
              }}
              className={`${buttonBase} bg-status-rejected text-white hover:opacity-90`}
            >
              {dict.common.delete}
            </button>
          </div>
        }
      >
        <p className="py-2 text-sm text-text-primary">
          {format(a.deleteMessage, { name: application.title ? `${application.title} · ${application.company}` : application.company })}
        </p>
      </Modal>
    );
  }

  return (
    <Modal
      title={a.detailsTitle}
      onClose={onClose}
      footer={
        <div className="flex gap-2">
          <button onClick={() => setMode("edit")} className={`${buttonBase} bg-primary text-white hover:bg-primary-hover`}>
            {dict.common.edit}
          </button>
          <button
            onClick={() => setMode("confirmDelete")}
            className={`${buttonBase} border border-status-rejected text-status-rejected hover:bg-status-rejected-bg`}
          >
            {dict.common.delete}
          </button>
        </div>
      }
    >
      <ApplicationDetails application={application} />
    </Modal>
  );
}