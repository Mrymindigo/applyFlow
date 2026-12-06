"use client";

import ApplicationForm from "@/components/application/ApplicationForm";
import { useI18n } from "@/context/LocaleContext";
import { useApplications } from "@/hooks/useApplications";
import Modal from "@/shared/Modal";
import { todayISO } from "@/utils/date";

export default function AddApplicationModal({ onClose }: { onClose: () => void }) {
  const { dict } = useI18n();
  const { addApplication } = useApplications();

  return (
    <Modal title={dict.applications.addTitle} onClose={onClose}>
      <ApplicationForm
        defaultDate={todayISO()}
        onCancel={onClose}
        onSubmit={(data) => {
          addApplication(data);
          onClose();
        }}
      />
    </Modal>
  );
}
