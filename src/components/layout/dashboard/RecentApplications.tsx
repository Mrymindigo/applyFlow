"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FiPlus } from "react-icons/fi";

import Title from "@/components/layout/Title";
import Modal from "@/shared/Modal";
import ApplicationForm from "@/components/application/ApplicationForm";
import ApplicationDetails from "@/components/application/ApplicationDetails";
import StatusBadge from "@/components/application/StatusBadge";
import { useApplications } from "@/context/ApplicationsContext";
import { todayISO, formatDate } from "@/utils/date";

import type { Applications } from "@/types/applicatons";

const MAX_VISIBLE = 4;

const avatarColors = ["bg-avatar-1", "bg-avatar-2", "bg-avatar-3", "bg-avatar-4"];

/** Same company, same colour: derived from the name instead of a numeric id. */
function avatarColor(company: string) {
  const sum = [...company].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return avatarColors[sum % avatarColors.length];
}

/* ---------- Helpers ---------- */
const subscribe = () => () => { };
function useToday() {
  return useSyncExternalStore<string | null>(subscribe, todayISO, () => null);
}

function groupLabel(iso: string | undefined, today: string | null) {
  if (!iso) return "Earlier";
  return today && iso === today ? "Today" : formatDate(iso);
}

/* ---------- Main component ---------- */
export default function RecentApplications() {
  const { applications, isLoaded, addApplication } = useApplications();
  const [selected, setSelected] = useState<Applications | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formDate, setFormDate] = useState("");
  const today = useToday();

  // جدیدترین‌ها اول، فقط ۴ تا
  const visible = [...applications]
    .sort((a, b) => (b.appliedAt ?? "").localeCompare(a.appliedAt ?? "") || b.createdAt.localeCompare(a.createdAt))
    .slice(0, MAX_VISIBLE);

  const groups = visible.reduce<Record<string, Applications[]>>((acc, app) => {
    (acc[groupLabel(app.appliedAt, today)] ||= []).push(app);
    return acc;
  }, {});

  return (
    <section className="flex flex-col gap-4 w-full bg-background shadow-[0_8px_30px_rgba(139,92,246,0.18)] px-6 py-4 rounded-3xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <Title title="recent applications history" />
        <button
          onClick={() => {
            setFormDate(todayISO());
            setShowForm(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7c4de8]"
        >
          <FiPlus size={16} /> Add application
        </button>
      </div>

      {/* List */}
      {!isLoaded ? (
        // Avoid flashing the empty message before localStorage has been read.
        <div className="h-40" aria-hidden="true" />
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-secondary">
          No applications yet. Click “Add application” to create your first one.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {Object.entries(groups).map(([label, items]) => (
            <div key={label}>
              <p className="mb-1 text-xs font-medium text-text-secondary">{label}</p>
              <ul className="divide-y divide-black/5">
                {items.map((app) => (
                  <li key={app.id} className="flex items-center gap-3 py-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-text-primary ${avatarColor(app.company)}`}
                    >
                      {app.company.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text-primary">
                        {app.title || app.company}
                      </p>
                      <p className="truncate text-xs text-text-secondary">
                        {[app.company, app.type, app.location].filter(Boolean).join(" · ")}
                      </p>
                    </div>

                    <StatusBadge status={app.status} />

                    <button
                      onClick={() => setSelected(app)}
                      aria-label={`View details for ${app.company}`}
                      className="shrink-0 rounded-full p-2 text-text-secondary hover:bg-black/5"
                    >
                      <BsThreeDots size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/applications"
        className="text-sm font-medium text-[#8B5CF6] hover:underline"
      >
        View All Applications History ›
      </Link>

      {/* Details modal */}
      {selected && (
        <Modal title="Application details" onClose={() => setSelected(null)}>
          <ApplicationDetails application={selected} />
        </Modal>
      )}

      {/* Add application modal */}
      {showForm && (
        <Modal title="Add application" onClose={() => setShowForm(false)}>
          <ApplicationForm
            defaultDate={formDate}
            onCancel={() => setShowForm(false)}
            onSubmit={(data) => {
              addApplication(data);
              setShowForm(false);
            }}
          />
        </Modal>
      )}
    </section>
  );
}


