import CardsSkeleton from "./cardsSkeleton";

export default function SectionLoadingSkeleton({ showCategories = true }) {
    return (
        <div className="w-full flex justify-center pt-28 md:pt-28 pb-16 px-4">
            <div className="w-full max-w-screen-xl mx-auto flex flex-col gap-6">
                <div className="h-9 w-56 bg-slate-200 animate-pulse rounded-md" />
                {showCategories && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center gap-3 p-3 sm:p-4 bg-slate-50 rounded-md"
                            >
                                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-slate-200 animate-pulse" />
                                <div className="h-4 w-16 bg-slate-200 animate-pulse rounded" />
                            </div>
                        ))}
                    </div>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 w-full">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <CardsSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
