export default function Loading() {
    return (
        <div className="flex flex-col gap-6 pt-28 md:pt-28 pb-16 mx-3 sm:mx-6">
            <div className="flex flex-col lg:flex-row gap-6 justify-between">
                <div className="w-full lg:w-[560px] h-80 lg:h-[520px] rounded-xl bg-slate-200 animate-pulse" />
                <div className="flex-1 flex flex-col gap-4 p-4 border border-slate-200 rounded-xl">
                    <div className="h-5 w-36 bg-slate-200 animate-pulse rounded-full" />
                    <div className="h-8 w-3/4 bg-slate-200 animate-pulse rounded" />
                    <div className="h-5 w-1/3 bg-slate-200 animate-pulse rounded" />
                    <div className="h-8 w-32 bg-slate-200 animate-pulse rounded mt-2" />
                    <div className="h-24 w-full bg-slate-200 animate-pulse rounded mt-4" />
                    <div className="h-24 w-full bg-slate-200 animate-pulse rounded" />
                </div>
                <div className="w-full lg:w-60 h-64 rounded-xl bg-slate-200 animate-pulse shrink-0" />
            </div>
        </div>
    );
}
