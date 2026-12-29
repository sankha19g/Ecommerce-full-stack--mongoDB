export default function Loading() {
    return (
        <div className="w-full max-w-5xl mx-auto px-4 pt-28 md:pt-28 pb-16 space-y-5">
            <div className="h-9 w-72 bg-slate-200 animate-pulse rounded mx-auto" />
            <div className="h-10 w-36 bg-slate-200 animate-pulse rounded-md" />
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-full flex flex-row gap-4 border border-slate-200 p-3 rounded-lg bg-white">
                    <div className="w-32 sm:w-48 h-32 sm:h-48 bg-slate-200 animate-pulse rounded-md shrink-0" />
                    <div className="flex-1 space-y-3 py-2">
                        <div className="h-5 w-2/3 bg-slate-200 animate-pulse rounded" />
                        <div className="h-5 w-1/2 bg-slate-200 animate-pulse rounded" />
                        <div className="h-5 w-1/3 bg-slate-200 animate-pulse rounded" />
                        <div className="h-5 w-1/4 bg-slate-200 animate-pulse rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
}
