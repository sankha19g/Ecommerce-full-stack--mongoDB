export default function Loading() {
    return (
        <div className="pt-28 md:pt-28 pb-16 px-4 max-w-7xl mx-auto w-full min-h-screen">
            <div className="h-9 w-64 bg-slate-200 animate-pulse rounded mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                    <div className="h-56 bg-slate-200 animate-pulse rounded-2xl" />
                    <div className="h-72 bg-slate-200 animate-pulse rounded-2xl" />
                </div>
                <div className="lg:col-span-4">
                    <div className="h-80 bg-slate-200 animate-pulse rounded-2xl" />
                </div>
            </div>
        </div>
    );
}
