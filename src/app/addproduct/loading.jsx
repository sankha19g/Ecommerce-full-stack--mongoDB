export default function Loading() {
    return (
        <div className="pt-28 md:pt-28 pb-16 flex flex-col items-center w-full px-4">
            <div className="h-10 w-64 bg-slate-200 animate-pulse rounded mb-6" />
            <div className="w-[90%] lg:w-[50%] border border-slate-200 rounded-xl p-10 space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                        <div className="h-4 w-32 bg-slate-200 animate-pulse rounded" />
                        <div className="h-11 w-full bg-slate-200 animate-pulse rounded-lg" />
                    </div>
                ))}
                <div className="h-11 w-full bg-slate-200 animate-pulse rounded-lg mt-4" />
            </div>
        </div>
    );
}
