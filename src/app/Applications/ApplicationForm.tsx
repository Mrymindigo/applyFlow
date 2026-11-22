'use client'


import React from 'react'
import { useState } from 'react';

import {
  type NewApplication,
  type ApplicationStatus,
} from "@/context/ApplicationsContext";

const STATUSES: ApplicationStatus[] = ["Applied", "Interview", "Offer", "Rejected"];

function ApplicationForm({
    defaultDate,
    onSubmit,
    onCancel,
}: {
    defaultDate: string;
    onSubmit: (data: NewApplication) => void;
    onCancel: () => void;
}) {
    const [form, setForm] = useState<NewApplication>({
        title: "",
        company: "",
        type: "Full-Time",
        location: "",
        status: "Applied",
        appliedAt: defaultDate,
        notes: "",
    });

    const set =
        (key: keyof NewApplication) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
                setForm((f) => ({ ...f, [key]: e.target.value }));

    const input =
        "w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-text-primary outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20";
    const label = "mb-1 block text-xs font-medium text-text-secondary";


    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="flex flex-col gap-3"
        >
            <div>
                <label className={label}>Job title</label>
                <input required className={input} value={form.title} onChange={set("title")} placeholder="Front-End Developer" />
            </div>
            <div>
                <label className={label}>Company</label>
                <input required className={input} value={form.company} onChange={set("company")} placeholder="Company name" />
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className={label}>Type</label>
                    <select className={input} value={form.type} onChange={set("type")}>
                        <option>Full-Time</option>
                        <option>Part-Time</option>
                        <option>Contract</option>
                        <option>Internship</option>
                    </select>
                </div>
                <div>
                    <label className={label}>Location</label>
                    <input required className={input} value={form.location} onChange={set("location")} placeholder="Remote" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className={label}>Status</label>
                    <select className={input} value={form.status} onChange={set("status")}>
                        {STATUSES.map((s) => (
                            <option key={s}>{s}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className={label}>Applied on</label>
                    <input type="date" required className={input} value={form.appliedAt} onChange={set("appliedAt")} />
                </div>
            </div>
            <div>
                <label className={label}>Notes (optional)</label>
                <textarea rows={3} className={input} value={form.notes} onChange={set("notes")} />
            </div>
            <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary hover:bg-black/5"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="rounded-full bg-[#8B5CF6] px-5 py-2 text-sm font-medium text-white hover:bg-[#7c4de8]"
                >
                    Save application
                </button>
            </div>
        </form>
    );
}

export default ApplicationForm
