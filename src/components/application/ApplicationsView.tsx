"use client";

import { useState } from "react";
import { FiPlus } from "react-icons/fi";

import ApplicationRow from "@/components/application/ApplicationRow";
import StatusSelect from "@/components/application/StatusSelect";
import { useI18n } from "@/context/LocaleContext";
import { useSearch } from "@/context/SearchContext";
import { format } from "@/dictionary/format";
import { useApplications } from "@/hooks/useApplications";
import AddApplicationModal from "@/modals/AddApplicationModal";
import ApplicationDetailsModal from "@/modals/ApplicationDetailsModal";
import SortDropDown from './SortDropDown'
import { APPLICATION_STATUSES } from "@/types/applications";
import { searchApplications } from "@/utils/applicationSearch";
import {
  countByStatus,
  filterByStatus,
  sortApplications,
  type SortKey,
  type StatusFilter,
} from "@/utils/applicationList";
import { formatNumber } from "@/utils/format";

const SORT_KEYS: SortKey[] = ["newest", "oldest", "company"];

export default function ApplicationsView() {
  const { applications, isLoaded, loadDemoData } = useApplications();
  const { dict, locale } = useI18n();
  const { query, setQuery } = useSearch();
  const a = dict.applications;

  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  // The header search narrows the list first; the status chips (and their counts) work within it.
  const matches = searchApplications(applications, query, dict);
  const counts = countByStatus(matches);
  const visible = sortApplications(filterByStatus(matches, status), sort, locale);
  const searching = query.trim().length > 0;
  const filters: StatusFilter[] = ["all", ...APPLICATION_STATUSES];

  return (
    <div className="mt-8 flex flex-col gap-6">
      {/* Title + add */}
      <div className="flex md:items-center items-start justify-between gap-6 md:gap-3 flex-col md:flex-row">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-text-primary">{a.title}</h1>
          {isLoaded && (
            <p className="text-xs text-text-secondary" role="status">
              {searching
                ? format(a.searchingFor, { query: query.trim() })
                : format(a.count, { count: formatNumber(applications.length, locale) })}
            </p>
          )}
        </div>
        <button
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          <FiPlus size={16} /> {a.add}
        </button>
      </div>

      {/* Filters + sort */}
      {applications.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label={dict.details.status} className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setStatus(f)}
                aria-pressed={status === f}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${status === f
                  ? "bg-primary text-white"
                  : "bg-surface text-text-secondary hover:bg-primary-light"
                  }`}
              >
                {f === "all" ? a.filterAll : dict.status[f]}{" "}
                <span className="opacity-70">{formatNumber(counts[f], locale)}</span>
              </button>
            ))}
          </div>
          <SortDropDown
            sort={sort}
            setSort={setSort}
            a={a}
          />
          {/* <label className="flex items-center gap-2 text-xs text-text-secondary">
            {a.sortLabel}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text-primary outline-none focus:border-primary"
            >
              {SORT_KEYS.map((k) => (
                <option key={k} value={k}>{a.sort[k]}</option>
              ))}
            </select>
          </label> */}
        </div>
      )}

      {/* List / empty states */}
      <section className="rounded-3xl bg-background px-6 py-2 shadow-[0_8px_30px_rgba(139,92,246,0.18)]">
        {!isLoaded ? (
          <div className="h-40" aria-hidden="true" />
        ) : applications.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <h2 className="text-lg font-bold text-text-primary">{a.emptyTitle}</h2>
            <p className="text-sm text-text-secondary">{a.emptyText}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setAdding(true)}
                className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
              >
                {a.add}
              </button>
              <button
                onClick={loadDemoData}
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
              >
                {a.loadDemo}
              </button>
            </div>
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <h2 className="text-lg font-bold text-text-primary">{a.noResultsTitle}</h2>
            <p className="text-sm text-text-secondary">{a.noResultsText}</p>
            <button
              onClick={() => {
                setStatus("all");
                setQuery("");
              }}
              className="rounded-full border border-primary-muted px-4 py-2 text-sm font-medium text-primary hover:bg-primary-light"
            >
              {a.resetFilters}
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-black/5">
            {visible.map((app) => (
              <ApplicationRow
                key={app.id}
                application={app}
                onOpen={() => setSelectedId(app.id)}
                status={<StatusSelect application={app} />}
              />
            ))}
          </ul>
        )}
      </section>

      {selectedId && (
        <ApplicationDetailsModal applicationId={selectedId} onClose={() => setSelectedId(null)} />
      )}
      {adding && <AddApplicationModal onClose={() => setAdding(false)} />}
    </div>
  );
}
