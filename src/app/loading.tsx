
export default function Loading() {
    return (
        <main className="mt-8 animate-pulse space-y-8" aria-label="Loading">
            <div className="space-y-3">
                <div className="h-8 w-52 rounded-lg bg-slate-200" />
                <div className="h-4 w-72 max-w-full rounded-lg bg-slate-100" />
            </div>
            <div className="grid gap-6 lg:grid-cols-[35fr_25fr_40fr]">
                <div className="h-64 rounded-3xl bg-slate-100" />
                <div className="h-64 rounded-3xl bg-slate-100" />
                <div className="h-64 rounded-3xl bg-slate-100" />
            </div>
            <div className="h-72 rounded-3xl bg-slate-100" />
        </main>
    );
}
