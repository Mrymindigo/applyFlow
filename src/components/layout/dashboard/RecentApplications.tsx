"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { FiChevronRight, FiPlus } from "react-icons/fi";

import Title from "@/components/layout/Title";
import ApplicationRow from "@/components/application/ApplicationRow";
import AddApplicationModal from "@/modals/AddApplicationModal";
import ApplicationDetailsModal from "@/modals/ApplicationDetailsModal";
import { useApplications } from "@/hooks/useApplications";
import { useI18n } from "@/context/LocaleContext";
import { todayISO, formatDate } from "@/utils/date";

import type { Dictionary } from "@/dictionary";
import type { Locale } from "@/types/enums/Locale";
import type { Applications } from "@/types/applications";

const MAX_VISIBLE = 4;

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
  const { applications, isLoaded, loadDemoData } = useApplications();
  const { dict, locale } = useI18n();
  const t = dict.dashboard.recent;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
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
      <div className="flex items-center justify-between mt-4 gap-6 md:gap-3 flex-col md:flex-row">
        <Title title={t.title} />
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-hover"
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
            className="rounded-full border border-primary px-4 py-1.5 text-sm font-medium text-primary transition hover:bg-primary-light"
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
                  <ApplicationRow key={app.id} application={app} onOpen={() => setSelectedId(app.id)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/applications"
        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        {t.viewAll} <FiChevronRight size={14} className="rtl:rotate-180" />
      </Link>

      {selectedId && (
        <ApplicationDetailsModal applicationId={selectedId} onClose={() => setSelectedId(null)} />
      )}
      {showForm && <AddApplicationModal onClose={() => setShowForm(false)} />}
    </section>
  );
}


