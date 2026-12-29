import mongoose from "mongoose";
import Reviews from "../../components/reviews";
import PurchaseBox from "../../components/PurchaseBox";
import ProductDescription from "../../components/productdescription";
import { Star } from "lucide-react";
import Recomendedcards from "../../components/recomendedcards";
import { FALLBACK_PRODUCTS } from "../../components/cards";
import menFallback from "../../data/menProducts.json";
import womenFallback from "../../data/womenProducts.json";
import kidsFallback from "../../data/kidsProducts.json";
import connectMongoDB from "../../../../lib/mongodb";
import Product from "../../../../models/product";
import MenProduct from "../../../../models/menProduct";
import WomenProduct from "../../../../models/womenProduct";
import KidProduct from "../../../../models/kidProduct";

export const dynamic = "force-dynamic";

const ALL_FALLBACK_PRODUCTS = [
    ...FALLBACK_PRODUCTS,
    ...menFallback,
    ...womenFallback,
    ...kidsFallback,
];

const getRandomFutureDate = () => {
    const today = new Date();
    const randomDays = Math.floor(Math.random() * 3) + 1;
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + randomDays);
    return {
        relativeText: `${randomDays} ${randomDays === 1 ? 'day' : 'days'} from today`,
        formattedDate: futureDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
};

const getProduct = async (id) => {
    const fallbackProduct = ALL_FALLBACK_PRODUCTS.find((p) => p._id === id);
    if (fallbackProduct) {
        return { product: fallbackProduct, error: null };
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { product: null, error: null };
    }
    try {
        await connectMongoDB();
        const results = await Promise.all([
            Product.findById(id).lean(),
            MenProduct.findById(id).lean(),
            WomenProduct.findById(id).lean(),
            KidProduct.findById(id).lean(),
        ]);
        const found = results.find(Boolean);
        if (found) {
            return { product: JSON.parse(JSON.stringify(found)), error: null };
        }
        return { product: null, error: null };
    } catch (error) {
        console.error("Error fetching product:", error);
        return { product: null, error: "Unable to load product details right now. Please check database connectivity." };
    }
};

export default async function ProductDetailPage({ params }) {
    const { id } = await params;
    const { product, error } = await getProduct(id);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center mt-32 p-10">
                <h1 className="text-center text-3xl font-bold text-red-600">Unable to Load Product</h1>
                <p className="text-slate-500 mt-2">{error}</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex flex-col justify-center items-center mt-32 p-10">
                <h1 className="text-center text-3xl font-bold text-red-600">Product Not Found</h1>
                <p className="text-slate-500 mt-2">The product you are looking for does not exist or has been removed.</p>
            </div>
        );
    }

    const safeRating = Math.max(0, Math.min(5, Math.round(Number(product.rating)) || 0));
    const priceNum = Number(product.price);
    const costNum = Number(product.costprice);
    const discountPercent =
        Number.isFinite(costNum) && Number.isFinite(priceNum) && costNum > 0 && costNum > priceNum
            ? (((costNum - priceNum) / costNum) * 100).toFixed(2)
            : null;

    const now = new Date();
    const hoursLeft = 23 - now.getHours();
    const minutesLeft = 59 - now.getMinutes();
    const dateInfo = getRandomFutureDate();

    return (
        <div className="flex flex-col gap-4 pt-28 md:pt-32 pb-24 mx-3 sm:mx-6 mb-10">

            {/* Top section: on mobile stacks, on desktop side-by-side */}
            <div className="flex flex-col lg:flex-row gap-4 justify-between">

                {/* 1. Image */}
                <div className="border border-slate-200 w-full lg:w-[560px] h-auto lg:h-[520px] relative rounded-xl flex items-center justify-center">
                    <div className="p-3 rounded-xl border border-slate-200 w-full lg:w-[480px] h-72 sm:h-96 lg:h-[480px] m-3 flex items-center justify-center bg-slate-50">
                        {product.image ? (
                            <img className="object-scale-down w-full h-full" src={product.image} alt={product.title || "Product"} />
                        ) : (
                            <span className="text-slate-400 text-sm">No image available</span>
                        )}
                    </div>
                </div>

                {/* 2. Title, Company, Rating, Price, Discount, Description */}
                <div className="border rounded-xl p-4 w-full lg:w-[560px] h-fit relative border-slate-200">
                    {(product.category || product.subcategory) && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                            {product.category && (
                                <span className="text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-0.5 rounded-full">
                                    {product.category}
                                </span>
                            )}
                            {product.subcategory && (
                                <span className="text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200 px-2.5 py-0.5 rounded-full">
                                    {product.subcategory}
                                </span>
                            )}
                        </div>
                    )}
                    <p className="font-bold text-xl sm:text-2xl">{product.title}</p>
                    <p className="italic text-yellow-700 hover:text-yellow-900 hover:underline mt-1">
                        {product.company || <span className="text-gray-400 italic font-light">Company not provided</span>}
                    </p>
                    {Array.isArray(product.tags) && product.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                            {product.tags.map((tag) => (
                                <span key={tag} className="text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                    <div className="flex flex-row items-center mt-1">
                        <div className="flex text-orange-500">
                            {[...Array(safeRating)].map((_, i) => (
                                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                            ))}
                        </div>
                        <div className="flex text-gray-400">
                            {[...Array(5 - safeRating)].map((_, i) => (
                                <Star key={i} size={18} strokeWidth={1} />
                            ))}
                        </div>
                        <p className="ml-2">{safeRating} out of 5</p>
                    </div>
                    <p className="text-2xl sm:text-3xl font-semibold mt-2">{product.price != null ? `₹${product.price}` : "No price available"}</p>
                    <div className="text-gray-500 line-through">{product.costprice != null ? `₹${product.costprice}` : "No costprice available"}</div>
                    {discountPercent && (
                        <p className="text-lg text-red-600 font-semibold">
                            {discountPercent}% off
                        </p>
                    )}
                    <ProductDescription />
                </div>

                {/* 3. Purchase Box — on mobile shows below info, on desktop stays in row */}
                <PurchaseBox
                    product={product}
                    dateInfo={dateInfo}
                    hoursLeft={hoursLeft}
                    minutesLeft={minutesLeft}
                />
            </div>

            {/* 4. Customer Reviews */}
            <div>
                <Reviews rating={safeRating} />
            </div>

            {/* 5. Similar Products */}
            <div className="border border-slate-200 rounded-xl p-4 mb-10 h-fit w-full">
                <p className="text-3xl sm:text-4xl mb-4">Similar Products</p>
                <div className="flex flex-row gap-3 mt-4 overflow-x-scroll overflow-y-hidden">
                    <Recomendedcards />
                </div>
            </div>

        </div>
    );
}
