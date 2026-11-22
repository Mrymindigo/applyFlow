"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FiPlus } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

import Title from "@/components/layout/Title";
import ApplicationForm from '@/app/Applications/ApplicationForm'
import ApplicationDetails from '@/app/Applications/ApplicationDetails'

import {
  useApplications,
  type Applications,
  type ApplicationStatus,
} from "@/context/ApplicationsContext";

const MAX_VISIBLE = 4;

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "bg-status-applied-bg text-status-applied",
  Interview: "bg-status-interview-bg text-status-interview",
  Offer: "bg-status-offer-bg text-status-offer",
  Rejected: "bg-status-rejected-bg text-status-rejected",
};

// کلاس‌ها باید کامل نوشته بشن تا Tailwind پیداشون کنه
const avatarColors = ["bg-avatar-1", "bg-avatar-2", "bg-avatar-3", "bg-avatar-4"];

/* ---------- Helpers ---------- */
function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function formatDate(iso?: string) {
  if (!iso) return "—";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// today فقط روی کلاینت و بعد از hydrate محاسبه میشه (روی سرور null برمیگرده)،
// پس new Date() هیچ‌وقت در زمان prerender اجرا نمیشه.
const subscribe = () => () => { };
function useToday() {
  return useSyncExternalStore<string | null>(subscribe, todayISO, () => null);
}

function groupLabel(iso: string | undefined, today: string | null) {
  if (!iso) return "Earlier";
  return today && iso === today ? "Today" : formatDate(iso);
}

/* ---------- Modal ---------- */
function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-background p-6 shadow-[0_8px_30px_rgba(139,92,246,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-text-primary">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-text-secondary hover:bg-black/5"
          >
            <IoClose size={22} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */
export default function RecentApplications() {
  const { applications, addApplication } = useApplications();
  const [selected, setSelected] = useState<Applications | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formDate, setFormDate] = useState("");
  const today = useToday();

  // جدیدترین‌ها اول، فقط ۴ تا
  const visible = [...applications]
    .sort((a, b) => (b.appliedAt ?? "").localeCompare(a.appliedAt ?? "") || b.id - a.id)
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
      {visible.length === 0 ? (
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
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-text-primary ${avatarColors[app.id % avatarColors.length]}`}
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

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[app.status]}`}
                    >
                      {app.status}
                    </span>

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
        <ApplicationDetails title="Application details" onClose={() => setSelected(null)}>
          <dl className="flex flex-col gap-3 text-sm">
            {[
              ["Position", selected.title || "—"],
              ["Company", selected.company],
              ["Type", selected.type || "—"],
              ["Location", selected.location || "—"],
              ["Applied on", formatDate(selected.appliedAt)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-text-secondary">{k}</dt>
                <dd className="text-right font-medium text-text-primary">{v}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4">
              <dt className="text-text-secondary">Status</dt>
              <dd>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selected.status]}`}>
                  {selected.status}
                </span>
              </dd>
            </div>
            {selected.notes && (
              <div>
                <dt className="mb-1 text-text-secondary">Notes</dt>
                <dd className="text-text-primary">{selected.notes}</dd>
              </div>
            )}
          </dl>
        </ApplicationDetails>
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


