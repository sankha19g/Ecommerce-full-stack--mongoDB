import Cards from "../components/cards";
import CategoryFilter from "../components/CategoryFilter";

export const dynamic = "force-dynamic";

export default async function Products({ searchParams }) {
    const resolved = await searchParams;
    const category = typeof resolved?.category === "string" ? resolved.category : "";
    const subcategory = typeof resolved?.subcategory === "string" ? resolved.subcategory : "";
    const q = typeof resolved?.q === "string" ? resolved.q : "";
    const isSearchMode = q.trim().length > 0;

    return (
        <div className="w-full flex justify-center pt-28 md:pt-28 pb-16 px-4">
            <div className="w-full max-w-screen-xl mx-auto flex flex-col gap-6">
                {!isSearchMode && (
                    <>
                        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 border-b border-slate-200 pb-4">
                            Explore Our Products
                        </h1>
                        <CategoryFilter
                            activeCategory={category}
                            activeSubcategory={subcategory}
                            activeQuery={q}
                        />
                    </>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 w-full">
                    <Cards category={isSearchMode ? "" : category} subcategory={isSearchMode ? "" : subcategory} q={q} />
                </div>
            </div>
        </div>
    );
}
