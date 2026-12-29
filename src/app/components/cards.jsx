import { Star } from "lucide-react";
import Link from "next/link";
import menFallback from "../data/menProducts.json";
import womenFallback from "../data/womenProducts.json";
import kidsFallback from "../data/kidsProducts.json";
import AddToCartButton from "./AddToCartButton";
import { matchesProductFilters } from "../lib/categories";
import { getAllProducts } from "../lib/cachedProducts";

export const FALLBACK_PRODUCTS = [
    {
        _id: "fallback-1",
        title: "Men's Running Sports Shoes",
        company: "Campus",
        price: 1299,
        costprice: 2199,
        rating: 4,
        category: "Shoes",
        subcategory: "",
        tags: ["shoes", "running", "sports", "sneakers", "footwear", "campus", "men"],
        image: "https://m.media-amazon.com/images/I/41OQXNnmjOL._AC_UL480_QL65_.jpg",
    },
    {
        _id: "fallback-2",
        title: "Classic Casual Cotton Shirt",
        company: "Allen Solly",
        price: 999,
        costprice: 1799,
        rating: 4.5,
        category: "Top wear",
        subcategory: "Shirt",
        tags: ["shirt", "casual", "cotton", "top wear", "allen solly", "men", "clothing"],
        image: "https://images-eu.ssl-images-amazon.com/images/I/61qMMGkDHfL._AC_SR300,375,0,C_BR3_.jpg",
    },
    {
        _id: "fallback-3",
        title: "Classic Analog Wrist Watch",
        company: "Timex",
        price: 1499,
        costprice: 2999,
        rating: 4.5,
        category: "Electronics",
        subcategory: "",
        tags: ["watch", "analog", "wrist watch", "timex", "classic", "electronics", "accessory"],
        image: "https://m.media-amazon.com/images/I/71-4brpAqrL._SX679_.jpg",
    },
    {
        _id: "fallback-4",
        title: "Slim Fit Chino Trousers",
        company: "Levi's",
        price: 1399,
        costprice: 2499,
        rating: 4,
        category: "Bottoms",
        subcategory: "Trousers",
        tags: ["trousers", "chinos", "pants", "slim fit", "bottoms", "levis", "men"],
        image: "https://images-eu.ssl-images-amazon.com/images/I/61dFcpPdJkL._AC_SR300,375,0,C_BR3_.jpg",
    },
    {
        _id: "fallback-5",
        title: "Lightweight Winter Bomber Jacket",
        company: "Roadster",
        price: 1899,
        costprice: 3499,
        rating: 4,
        category: "Top wear",
        subcategory: "Jackets",
        tags: ["jacket", "jackets", "bomber", "winter", "top wear", "roadster", "outerwear"],
        image: "https://m.media-amazon.com/images/I/318VgxVnijL.__AC_SR166,182___.jpg",
    },
    {
        _id: "fallback-6",
        title: "Wireless Over-Ear Headphones",
        company: "Sony",
        price: 2499,
        costprice: 4999,
        rating: 5,
        category: "Electronics",
        subcategory: "",
        tags: ["headphones", "wireless", "bluetooth", "audio", "sony", "electronics", "music"],
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    },
    {
        _id: "fallback-7",
        title: "Minimalist Everyday Watch",
        company: "Fossil",
        price: 3299,
        costprice: 5499,
        rating: 4.5,
        category: "Electronics",
        subcategory: "",
        tags: ["watch", "minimalist", "fossil", "wrist watch", "everyday", "electronics", "accessory"],
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    },
    {
        _id: "fallback-8",
        title: "Water-Resistant Travel Backpack",
        company: "American Tourister",
        price: 1599,
        costprice: 2899,
        rating: 4,
        category: "Bags",
        subcategory: "",
        tags: ["bag", "bags", "backpack", "travel", "water-resistant", "american tourister", "laptop bag"],
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    },
];

const ALL_HARDCODED_PRODUCTS = [
    ...FALLBACK_PRODUCTS,
    ...menFallback,
    ...womenFallback,
    ...kidsFallback,
];

const getProducts = async () => getAllProducts(ALL_HARDCODED_PRODUCTS);

export default async function Cards({ category = "", subcategory = "", q = "" } = {}) {
    const products = await getProducts();
    const filteredProducts = products.filter((product) =>
        matchesProductFilters(product, { category, subcategory, q })
    );

    if (filteredProducts.length === 0) {
        return (
            <div className="col-span-full rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-slate-600">
                <p className="text-lg font-semibold text-slate-800">No matching products found</p>
                <p className="text-sm text-slate-500 mt-1">Try changing the category, subcategory, or search term.</p>
            </div>
        );
    }

    return (
        <>
            {filteredProducts.map((props) => {
                const rating = Math.max(0, Math.min(5, Math.round(Number(props.rating)) || 0));
                const priceNum = Number(props.price);
                const costNum = Number(props.costprice);
                const discount = Number.isFinite(costNum) && Number.isFinite(priceNum) && costNum > 0 && costNum > priceNum
                    ? (((costNum - priceNum) / costNum) * 100).toFixed(0)
                    : null;
                return (
                    <div key={props._id} className="w-full h-fit rounded-xs border-2 border-slate-200 flex flex-col justify-between cursor-pointer hover:translate-y-px hover:bg-slate-50">
                        <Link href={`/productsdetails/${props._id}`}>
                            <div className="m-2 h-48 sm:h-52 md:h-60 w-auto rounded-md border-slate-200 bg-slate-100 flex items-center justify-center overflow-hidden">
                                {props.image ? (
                                    <img className="object-cover w-full h-full" src={props.image} alt={props.title || "Product"} loading="lazy" />
                                ) : (
                                    <span className="text-xs text-slate-400">No image</span>
                                )}
                            </div>
                        </Link>
                        <div className="m-2 w-auto h-fit rounded-md p-1">
                            {props.category && (
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                                    {props.category}
                                    {props.subcategory ? ` · ${props.subcategory}` : ""}
                                </p>
                            )}
                            <p className="italic text-yellow-700 hover:text-yellow-900 hover:underline">{props.company || <span className="text-gray-400 italic font-light">
                                Company not provided
                            </span>}</p>
                            <p className=" text-md lg:text-lg truncate ">{props.title || "No Title"}</p>
                            <div className="flex flex-row items-center gap-2">
                                {discount && (
                                    <p className=" text-sm lg:text-md text-[#cc1c39] font-medium"> - {discount}%</p>
                                )}
                                <p className=" text-md lg:text-xl font-bold">{props.price != null ? `₹${props.price}` : "No Price"}</p>
                                {props.costprice != null && (
                                    <div className="text-xs text-gray-500 line-through">&#8377;{props.costprice}</div>
                                )}
                            </div>
                            <div className="flex flex-row">
                                <div className="flex text-orange-500 hover:text-orange-700">
                                    {[...Array(rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={18}
                                            fill="currentColor"
                                            strokeWidth={0}
                                        />
                                    ))}
                                </div>
                                <div className="flex text-gray-400">
                                    {[...Array(5 - rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={18}
                                            strokeWidth={1}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 mt-2 w-full">
                                <AddToCartButton product={props} className="cursor-pointer w-full sm:flex-1 bg-amber-200 hover:bg-amber-400 rounded-md py-1.5 text-xs lg:text-sm text-black text-center font-medium transition-colors" />
                                <Link href={`/productsdetails/${props._id}`} className="w-full sm:flex-1">
                                    <button className="cursor-pointer w-full bg-amber-200 hover:bg-amber-400 rounded-md py-1.5 text-xs lg:text-sm font-medium transition-colors text-center">Buy now</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    )
}
