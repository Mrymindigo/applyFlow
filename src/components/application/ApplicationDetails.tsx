// import React from 'react'
// import { useEffect } from 'react';
// import { IoClose } from "react-icons/io5";

// function ApplicationDetails({
//   title,
//   onClose,
//   children,
// }: {
//   title: string;
//   onClose: () => void;
//   children: React.ReactNode;
// }) {
//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
//       onClick={onClose}
//       role="dialog"
//       aria-modal="true"
//       aria-label={title}
//     >
//       <div
//         className="w-full max-w-md rounded-3xl bg-background p-6 shadow-[0_8px_30px_rgba(139,92,246,0.18)]"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="mb-4 flex items-center justify-between">
//           <h3 className="text-lg font-bold text-text-primary">{title}</h3>
//           <button
//             onClick={onClose}
//             aria-label="Close"
//             className="rounded-full p-1 text-text-secondary hover:bg-black/5"
//           >
//             <IoClose size={22} />
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );
// }

// export default ApplicationDetails


import StatusBadge from "@/components/application/StatusBadge";
import { formatDate } from "@/utils/date";
import type { Applications } from "@/types/applicatons";

/** Read-only details of one application. Render it inside a <Modal>. */
export default function ApplicationDetails({
  application,
}: {
  application: Applications;
}) {
  const rows: [string, string][] = [
    ["Position", application.title || "—"],
    ["Company", application.company],
    ["Type", application.type || "—"],
    ["Location", application.location || "—"],
    ["Applied on", formatDate(application.appliedAt)],
  ];

  return (
    <dl className="flex flex-col gap-3 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4">
          <dt className="text-text-secondary">{k}</dt>
          <dd className="text-right font-medium text-text-primary">{v}</dd>
        </div>
      ))}

      <div className="flex items-center justify-between gap-4">
        <dt className="text-text-secondary">Status</dt>
        <dd>
          <StatusBadge status={application.status} />
        </dd>
      </div>

      {application.notes && (
        <div>
          <dt className="mb-1 text-text-secondary">Notes</dt>
          <dd className="text-text-primary">{application.notes}</dd>
        </div>
      )}
    </dl>
  );
}
