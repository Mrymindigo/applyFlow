
"use client";

import { useEffect } from "react";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";
import { useI18n } from "@/context/LocaleContext";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    const { dict } = useI18n();
    const t = dict.errors;
    useEffect(() => {
        // Keep the error available to the framework's reporting pipeline.
        console.error(error);
    }, [error]);

    return (
        <main className="flex min-h-[65vh] items-center justify-center px-4 py-12">
            <section className="w-full max-w-lg rounded-3xl border border-border bg-surface p-8 text-center shadow-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-status-rejected-bg text-status-rejected"><FiAlertTriangle size={26} /></span>
                <h1 className="mt-5 text-xl font-bold text-text-primary">{t.title}</h1>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{t.description}</p>
                <button onClick={() => reset()} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover">
                    <FiRefreshCw size={15} />{t.retry}
                </button>
            </section>
        </main>
    );
}
