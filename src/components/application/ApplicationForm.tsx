"use client";
import React, { useState } from "react";
import { FiCalendar, FiClock, FiVideo } from "react-icons/fi";
import { useI18n } from "@/context/LocaleContext";
import DateInput from "@/components/application/DateInput";
import { APPLICATION_STATUSES, APPLY_SOURCES, SOURCES_WITH_NAME, type ApplySource, type Interview, type NewApplication } from "@/types/applications";
import { newId } from "@/utils/id";


const JOB_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship"] as const;
const labelClass = "mb-1 block text-xs font-medium text-text-secondary";
const inputClass = "w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";


function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<label className="block">
    <span className={labelClass}>
      {label}
    </span>
    {children}
  </label>)
}

export default function ApplicationForm({ initial, defaultDate, submitLabel, onSubmit, onCancel }: {
  initial?: NewApplication; defaultDate: string; submitLabel?: string;
  onSubmit: (data: NewApplication) => void; onCancel: () => void;
}) {
  const { dict } = useI18n();
  const f = dict.form;
  const existingInterviews = initial?.interviews ?? [];
  const firstInterview = existingInterviews[0];
  const [form, setForm] = useState<NewApplication>({
    title: initial?.title ?? "",
    company: initial?.company ?? "",
    type: initial?.type ?? "Full-Time",
    location: initial?.location ?? "",
    status: initial?.status ?? "Applied",
    appliedAt: initial?.appliedAt ?? defaultDate,
    notes: initial?.notes ?? "",
    source: initial?.source,
    sourceName: initial?.sourceName ?? "",
    interviews: existingInterviews,
  });


  const [interviewDate, setInterviewDate] = useState(firstInterview?.at.slice(0, 10) ?? "");
  const [interviewTime, setInterviewTime] = useState(firstInterview?.at.slice(11, 16) ?? "");
  const [interviewLink, setInterviewLink] = useState(firstInterview?.link ?? "");
  const [interviewKind, setInterviewKind] = useState(firstInterview?.kind ?? "");
  const [interviewError, setInterviewError] = useState("");
  type TextFieldKey = "title" | "company" | "type" | "location" | "status" | "appliedAt" | "notes" | "source" | "sourceName";
  const set = (key: TextFieldKey) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value } as NewApplication));
  const needsName = !!form.source && SOURCES_WITH_NAME.includes(form.source);
  const setSource = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ApplySource | "";
    setForm(prev => ({ ...prev, source: value || undefined, sourceName: "" }));
  };


  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if ((interviewDate && !interviewTime) || (!interviewDate && interviewTime)) {
      setInterviewError(f.interviewDateTimeRequired);
      return;
    }
    const interviews: Interview[] = interviewDate && interviewTime ? [{
      id: firstInterview?.id ?? newId(), at: `${interviewDate}T${interviewTime}`,
      kind: interviewKind.trim() || undefined,
      link: interviewLink.trim() || undefined,
      notes: firstInterview?.notes,
    },
    ...existingInterviews.slice(1)] : existingInterviews.slice(1);
    onSubmit({
      ...form, title: form.title?.trim(),
      company: form.company.trim(),
      location: form.location?.trim(),
      notes: form.notes?.trim(),
      sourceName: needsName ? form.sourceName?.trim() || undefined : undefined,
      interviews
    });
  }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Field label={f.title}>
        <input
          required
          className={inputClass}
          value={form.title ?? ""}
          onChange={set("title")}
          placeholder={f.titlePlaceholder} />
      </Field>
      <Field label={f.company}>
        <input
          required className={inputClass}
          value={form.company}
          onChange={set("company")}
          placeholder={f.companyPlaceholder} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={f.type}>
          <select className={inputClass} value={form.type} onChange={set("type")}>
            {JOB_TYPES.map(t => <option key={t} value={t}>{dict.jobType[t]}</option>)}
          </select>
        </Field>
        <Field label={f.location}>
          <input
            required
            className={inputClass}
            value={form.location ?? ""}
            onChange={set("location")}
            placeholder={f.locationPlaceholder} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <span className={labelClass}>
            {f.appliedAt}
          </span>
          <DateInput
            className={inputClass}
            value={form.appliedAt ?? ""}
            onChange={iso => setForm(prev => ({ ...prev, appliedAt: iso }))} />
        </div>
        <Field label={f.status}>
          <select className={inputClass} value={form.status} onChange={set("status")}>
            {APPLICATION_STATUSES.map(s => <option key={s} value={s}>
              {dict.status[s]}</option>)}
          </select>
        </Field>
      </div>
      <div className={needsName ? "grid grid-cols-2 gap-3" : ""}>
        <Field label={f.source}>
          <select className={inputClass} value={form.source ?? ""} onChange={setSource}>
            <option value="">
              {f.sourceNone}
            </option>
            {APPLY_SOURCES.map(s => <option key={s} value={s}>{dict.applySource[s]}</option>)}
          </select>
        </Field>
        {needsName &&
          <Field label={f.sourceName}>
            <input className={inputClass} value={form.sourceName ?? ""} onChange={set("sourceName")} placeholder={f.sourcePlaceholder} />
          </Field>
        }
      </div>
      <section className="rounded-2xl border border-primary/15 bg-primary/[0.035] p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FiCalendar />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              {f.interviewSchedule}
            </h3>
            <p className="text-[11px] text-text-secondary">
              {f.interviewScheduleHint}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className={labelClass}>
              {f.interviewDate}
            </span>
            <DateInput
              className={inputClass}
              value={interviewDate}
              onChange={v => { setInterviewDate(v); setInterviewError("") }}
            />
          </div>
          <Field label={f.interviewTime}><div className="relative">
            <FiClock className="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-text-muted" size={15} />
            <input
              type="time"
              className={`${inputClass} ps-9`}
              value={interviewTime}
              onChange={e => { setInterviewTime(e.target.value); setInterviewError("") }}
            />
          </div>
          </Field>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label={f.interviewType}>
            <input
              className={inputClass}
              value={interviewKind}
              onChange={e => setInterviewKind(e.target.value)}
              placeholder={f.interviewTypePlaceholder}
            />
          </Field>
          <Field label={f.interviewLink}>
            <div className="relative">
              <FiVideo className="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-text-muted" size={15} />
              <input
                type="url"
                className={`${inputClass} ps-9`}
                value={interviewLink}
                onChange={e => setInterviewLink(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </Field>
        </div>
        {interviewError
          &&
          <p role="alert" className="mt-2 text-xs text-status-rejected">
            {interviewError}
          </p>}
        {(interviewDate || interviewTime || interviewLink || interviewKind)
          &&
          <button
            type="button"
            onClick={() => { setInterviewDate(""); setInterviewTime(""); setInterviewLink(""); setInterviewKind(""); setInterviewError("") }}
            className="mt-3 text-xs font-medium text-text-secondary underline underline-offset-2 hover:text-status-rejected">
            {f.clearInterview}
          </button>}
      </section>
      <Field label={f.notes}>
        <textarea rows={3} className={inputClass} value={form.notes ?? ""} onChange={set("notes")} />
      </Field>
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary hover:bg-black/5">
          {dict.common.cancel}
        </button>
        <button
          type="submit"
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-light hover:bg-primary-hover">
          {submitLabel ?? f.save}
        </button>
      </div>
    </form>)
}
