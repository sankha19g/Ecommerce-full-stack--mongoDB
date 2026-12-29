"use client";
import { useRouter } from "next/navigation";
import { LayoutGrid, X } from "lucide-react";
import { SECTIONS_CONFIG } from "../lib/categories";

export default function CategoryFilter({
    activeCategory = "",
    activeSubcategory = "",
    activeQuery = "",
    basePath = "/products",
    categories = SECTIONS_CONFIG.men.categories,
    subcategories = SECTIONS_CONFIG.men.subcategories,
    categoryMeta = SECTIONS_CONFIG.men.categoryMeta,
}) {
    const router = useRouter();

    const navigate = ({ category = activeCategory, subcategory = activeSubcategory, q = activeQuery }) => {
        const params = new URLSearchParams();
        if (category && category !== "All") params.set("category", category);
        if (subcategory && subcategory !== "All") params.set("subcategory", subcategory);
        if (q && q.trim()) params.set("q", q.trim());
        const qs = params.toString();
        router.push(qs ? `${basePath}?${qs}` : basePath);
    };

    const currentCategory = activeCategory || "All";
    const currentSubcategory = activeSubcategory || "All";
    const availableSubcategories = subcategories[currentCategory] || [];

    return (
        <div className="flex flex-col gap-4">
            {/* Circular Category Cards */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
                {["All", ...categories].map((cat) => {
                    const meta = categoryMeta[cat] || {
                        label: cat,
                        image: null,
                        bg: "from-slate-100 to-slate-200",
                    };
                    const isActive = currentCategory.toLowerCase() === cat.toLowerCase();

                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => navigate({ category: cat, subcategory: "" })}
                            className={`group cursor-pointer flex flex-col items-center justify-between gap-3 p-3 sm:p-4 bg-[#f8f8f8] rounded-md transition-all duration-200 hover:bg-slate-100 ${
                                isActive
                                    ? "ring-2 ring-pink-500 bg-pink-50/40"
                                    : "border border-transparent hover:border-slate-200"
                            }`}
                        >
                            <div
                                className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-gradient-to-br ${meta.bg} flex items-center justify-center ring-2 transition-transform duration-200 group-hover:scale-105 ${
                                    isActive ? "ring-pink-400" : "ring-rose-100"
                                }`}
                            >
                                {meta.image ? (
                                    <img
                                        src={meta.image}
                                        alt={meta.label}
                                        className="w-full h-full object-cover object-center"
                                        loading="lazy"
                                    />
                                ) : (
                                    <LayoutGrid className="w-9 h-9 sm:w-11 sm:h-11 text-slate-700" strokeWidth={1.6} />
                                )}
                            </div>
                            <span
                                className={`font-serif text-sm sm:text-base text-center leading-tight transition-colors ${
                                    isActive
                                        ? "font-bold text-pink-600"
                                        : "font-medium text-slate-900 group-hover:text-pink-600"
                                }`}
                            >
                                {meta.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Subcategories */}
            {availableSubcategories.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                        {currentCategory}:
                    </span>
                    {["All", ...availableSubcategories].map((sub) => {
                        const isActive = currentSubcategory.toLowerCase() === sub.toLowerCase();
                        return (
                            <button
                                key={sub}
                                type="button"
                                onClick={() => navigate({ subcategory: sub })}
                                className={`cursor-pointer px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                                    isActive
                                        ? "bg-[#121c26] text-white border-[#121c26]"
                                        : "bg-white text-slate-700 border-slate-300 hover:border-pink-500 hover:text-pink-600"
                                }`}
                            >
                                {sub}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Active Search Query Badge */}
            {activeQuery && (
                <div className="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Search:</span>
                    <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full text-sm font-medium">
                        &quot;{activeQuery}&quot;
                        <button
                            type="button"
                            aria-label="Clear search"
                            onClick={() => navigate({ q: "" })}
                            className="cursor-pointer hover:text-amber-700"
                        >
                            <X size={14} />
                        </button>
                    </span>
                    <button
                        type="button"
                        onClick={() => router.push(basePath)}
                        className="cursor-pointer text-xs font-semibold text-slate-500 hover:text-slate-800 underline ml-1"
                    >
                        Reset all filters
                    </button>
                </div>
            )}
        </div>
    );
}
