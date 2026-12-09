'use client'

import React from 'react'
import { useState } from 'react';
import { useI18n } from '@/context/LocaleContext';
import DateInput from '@/components/application/DateInput';
import {
    APPLICATION_STATUSES,
    APPLY_SOURCES,
    SOURCES_WITH_NAME,
    type ApplySource,
    type NewApplication,
} from "@/types/applications";

const JOB_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship"] as const;

const labelClass = "mb-1 block text-xs font-medium text-text-secondary";
const inputClass =
    "w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/** A <label> that wraps its input, so clicking the text focuses the field and screen readers announce it. */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <span className={labelClass}>{label}</span>
            {children}
        </label>
    );
}

function ApplicationForm({
    initial,
    defaultDate,
    submitLabel,
    onSubmit,
    onCancel,
}: {
    /** Pass the existing values to edit an application; leave out to create a new one. */
    initial?: NewApplication;
    defaultDate: string;
    submitLabel?: string;
    onSubmit: (data: NewApplication) => void;
    onCancel: () => void;
}) {
    const { dict } = useI18n();
    const f = dict.form;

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
    });

    const set =
        (key: keyof NewApplication) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
                setForm((prev) => ({ ...prev, [key]: e.target.value }));

    // "Job boards" and "Other" also ask for the exact name; changing to another source forgets it.
    const needsName = !!form.source && SOURCES_WITH_NAME.includes(form.source);
    const setSource = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value as ApplySource | "";
        setForm((prev) => ({ ...prev, source: value || undefined, sourceName: "" }));
    };

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit({
                    ...form,
                    title: form.title?.trim(),
                    company: form.company.trim(),
                    location: form.location?.trim(),
                    notes: form.notes?.trim(),
                    sourceName: needsName ? form.sourceName?.trim() || undefined : undefined,
                });
            }}
            className="flex flex-col gap-3"
        >
            <Field label={f.title}>
                <input required className={inputClass} value={form.title} onChange={set("title")} placeholder={f.titlePlaceholder} />
            </Field>
            <Field label={f.company}>
                <input required className={inputClass} value={form.company} onChange={set("company")} placeholder={f.companyPlaceholder} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
                <Field label={f.type}>
                    <select className={inputClass} value={form.type} onChange={set("type")}>
                        {JOB_TYPES.map((t) => (
                            <option key={t} value={t}>{dict.jobType[t]}</option>
                        ))}
                    </select>
                </Field>
                <Field label={f.location}>
                    <input required className={inputClass} value={form.location} onChange={set("location")} placeholder={f.locationPlaceholder} />
                </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {/* Not a <Field>: a <label> around a popup would re-trigger the button on every click inside it */}
                <div>
                    <span className={labelClass}>{f.appliedAt}</span>
                    <DateInput
                        className={inputClass}
                        value={form.appliedAt ?? ""}
                        onChange={(iso) => setForm((prev) => ({ ...prev, appliedAt: iso }))}
                    />
                </div>
                <Field label={f.status}>
                    <select className={inputClass} value={form.status} onChange={set("status")}>
                        {APPLICATION_STATUSES.map((s) => (
                            <option key={s} value={s}>{dict.status[s]}</option>
                        ))}
                    </select>
                </Field>
            </div>
            <div className={needsName ? "grid grid-cols-2 gap-3" : ""}>
                <Field label={f.source}>
                    <select className={inputClass} value={form.source ?? ""} onChange={setSource}>
                        <option value="">{f.sourceNone}</option>
                        {APPLY_SOURCES.map((s) => (
                            <option key={s} value={s}>{dict.applySource[s]}</option>
                        ))}
                    </select>
                </Field>
                {needsName && (
                    <Field label={f.sourceName}>
                        <input
                            className={inputClass}
                            value={form.sourceName ?? ""}
                            onChange={set("sourceName")}
                            placeholder={f.sourcePlaceholder}
                        />
                    </Field>
                )}
            </div>
            <Field label={f.notes}>
                <textarea rows={3} className={inputClass} value={form.notes} onChange={set("notes")} />
            </Field>
            <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary hover:bg-black/5"
                >
                    {dict.common.cancel}
                </button>
                <button
                    type="submit"
                    className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover"
                >
                    {submitLabel ?? f.save}
                </button>
            </div>
        </form>
    );
}

export default ApplicationForm
