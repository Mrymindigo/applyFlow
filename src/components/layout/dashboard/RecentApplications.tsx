"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FiChevronRight, FiPlus } from "react-icons/fi";

import Title from "@/components/layout/Title";
import Modal from "@/shared/Modal";
import ApplicationForm from "@/components/application/ApplicationForm";
import ApplicationDetails from "@/components/application/ApplicationDetails";
import StatusBadge from "@/components/application/StatusBadge";
import { useApplications } from "@/context/ApplicationsContext";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { todayISO, formatDate } from "@/utils/date";
import { jobTypeLabel } from "@/utils/labels";

import type { Dictionary } from "@/dictionary";
import type { Locale } from "@/types/enums/Local";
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

function groupLabel(
  iso: string | undefined,
  today: string | null,
  dict: Dictionary,
  locale: Locale
) {
  if (!iso) return dict.dashboard.recent.earlier;
  return today && iso === today ? dict.common.today : formatDate(iso, locale);
}

/* ---------- Main component ---------- */
export default function RecentApplications() {
  const { applications, isLoaded, addApplication, loadDemoData } = useApplications();
  const { dict, locale } = useI18n();
  const t = dict.dashboard.recent;
  const [selected, setSelected] = useState<Applications | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formDate, setFormDate] = useState("");
  const today = useToday();

  // جدیدترین‌ها اول، فقط ۴ تا
  const visible = [...applications]
    .sort((a, b) => (b.appliedAt ?? "").localeCompare(a.appliedAt ?? "") || b.createdAt.localeCompare(a.createdAt))
    .slice(0, MAX_VISIBLE);

  const groups = visible.reduce<Record<string, Applications[]>>((acc, app) => {
    (acc[groupLabel(app.appliedAt, today, dict, locale)] ||= []).push(app);
    return acc;
  }, {});

  return (
    <section className="flex flex-col gap-4 w-full bg-background shadow-[0_8px_30px_rgba(139,92,246,0.18)] px-6 py-4 rounded-3xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <Title title={t.title} />
        <button
          onClick={() => {
            setFormDate(todayISO());
            setShowForm(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7c4de8]"
        >
          <FiPlus size={16} /> {t.add}
        </button>
      </div>

      {/* List */}
      {!isLoaded ? (
        // Avoid flashing the empty message before localStorage has been read.
        <div className="h-40" aria-hidden="true" />
      ) : visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <p className="text-center text-sm text-text-secondary">{t.empty}</p>
          <button
            onClick={loadDemoData}
            className="rounded-full border border-[#8B5CF6] px-4 py-1.5 text-sm font-medium text-[#8B5CF6] transition hover:bg-[#8B5CF6]/10"
          >
            {t.loadDemo}
          </button>
        </div>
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
                        {[app.company, jobTypeLabel(dict, app.type), app.location].filter(Boolean).join(" · ")}
                      </p>
                    </div>

                    <StatusBadge status={app.status} />

                    <button
                      onClick={() => setSelected(app)}
                      aria-label={format(dict.applications.viewDetails, { name: app.company })}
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
        className="inline-flex items-center gap-1 text-sm font-medium text-[#8B5CF6] hover:underline"
      >
        {t.viewAll} <FiChevronRight size={14} className="rtl:rotate-180" />
      </Link>

      {/* Details modal */}
      {selected && (
        <Modal title={dict.applications.detailsTitle} onClose={() => setSelected(null)}>
          <ApplicationDetails application={selected} />
        </Modal>
      )}

      {/* Add application modal */}
      {showForm && (
        <Modal title={dict.applications.addTitle} onClose={() => setShowForm(false)}>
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


