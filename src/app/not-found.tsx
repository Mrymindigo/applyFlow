
"use client";

import Link from "next/link";
import { FiArrowLeft, FiCompass } from "react-icons/fi";
import { useI18n } from "@/context/LocaleContext";

export default function NotFound() {
    const { dict, dir } = useI18n();
    const t = dict.notFound;
    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
            <section className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-14 text-center shadow-[0_20px_70px_rgba(79,70,229,0.10)] sm:px-12">
                <div className="pointer-events-none absolute -end-16 -top-20 h-56 w-56 rounded-full bg-primary-light blur-3xl" />
                <div className="pointer-events-none absolute -start-20 -bottom-24 h-56 w-56 rounded-full bg-sky-100 blur-3xl" />
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-light text-primary">
                    <FiCompass size={38} />
                </div>
                <p className="relative text-6xl font-extrabold tracking-tight text-primary sm:text-8xl">{t.code}</p>
                <h1 className="relative mt-4 text-2xl font-bold text-text-primary">{t.title}</h1>
                <p className="relative mx-auto mt-3 max-w-md text-sm leading-7 text-text-secondary">{t.description}</p>
                <Link href="/" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-hover">
                    {dir === "rtl" ? <FiArrowLeft className="rotate-180" /> : <FiArrowLeft />}
                    {t.backHome}
                </Link>
            </section>
        </main>
    );
}
