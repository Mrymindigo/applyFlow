
"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <html lang="en">
            <body className="flex min-h-screen items-center justify-center bg-slate-50 px-6 font-sans text-slate-900">
                <main className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                    <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">ApplyFlow</p>
                    <h1 className="mt-4 text-2xl font-bold">Something went wrong</h1>
                    <p className="mt-3 text-sm leading-6 text-slate-500">The application encountered an unexpected error.</p>
                    <button onClick={() => reset()} className="mt-6 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Try again</button>
                </main>
            </body>
        </html>
    );
}
