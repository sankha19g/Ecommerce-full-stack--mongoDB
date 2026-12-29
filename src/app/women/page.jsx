import { SECTIONS_CONFIG, matchesProductFilters } from "../lib/categories";
import { getWomenProducts } from "../lib/cachedProducts";
import CategoryFilter from "../components/CategoryFilter";
import SectionProductGrid from "../components/SectionProductGrid";

export const dynamic = "force-dynamic";

export default async function WomenPage({ searchParams }) {
    const resolved = await searchParams;
    const category = typeof resolved?.category === "string" ? resolved.category : "";
    const subcategory = typeof resolved?.subcategory === "string" ? resolved.subcategory : "";
    const q = typeof resolved?.q === "string" ? resolved.q : "";

    const config = SECTIONS_CONFIG.women;
    const allProducts = await getWomenProducts();
    const filteredProducts = allProducts.filter((product) =>
        matchesProductFilters(product, { category, subcategory, q })
    );

    return (
        <div className="w-full flex justify-center pt-28 md:pt-28 pb-16 px-4">
            <div className="w-full max-w-screen-xl mx-auto flex flex-col gap-6">
                <div className="border-b border-slate-200 pb-4">
                    <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900">{config.heading}</h1>
                    <p className="text-sm text-slate-500 mt-1">{config.subheading}</p>
                </div>

                <CategoryFilter
                    activeCategory={category}
                    activeSubcategory={subcategory}
                    activeQuery={q}
                    basePath={config.basePath}
                    categories={config.categories}
                    subcategories={config.subcategories}
                    categoryMeta={config.categoryMeta}
                />

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 w-full">
                    <SectionProductGrid products={filteredProducts} />
                </div>
            </div>
        </div>
    );
}
