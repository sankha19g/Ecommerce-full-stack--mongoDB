export default function Loading() {
    return (
        <div className="pt-28 md:pt-20 min-h-screen bg-white">
            {/* Banner skeleton */}
            <div className="w-full h-72 sm:h-96 md:h-[460px] bg-slate-200 animate-pulse" />
            {/* Category grid skeleton */}
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
                <div className="h-7 w-52 bg-slate-200 animate-pulse rounded mb-8" />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="border border-slate-200 rounded-xs overflow-hidden">
                            <div className="w-full h-44 sm:h-48 bg-slate-200 animate-pulse" />
                            <div className="p-3 flex flex-col items-center gap-2">
                                <div className="h-3.5 w-20 bg-slate-200 animate-pulse rounded" />
                                <div className="h-4 w-24 bg-slate-200 animate-pulse rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
