import { Star } from "lucide-react";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import { FALLBACK_PRODUCTS } from "./cards";
import { getMainProducts } from "../lib/cachedProducts";

export default async function Recomendedcards() {
    const dbProducts = await getMainProducts();
    const products = [...dbProducts, ...FALLBACK_PRODUCTS];

    return (
        <>
            {products.map((props) => {
                const rating = Math.max(0, Math.min(5, Math.round(Number(props.rating)) || 0));
                const priceNum = Number(props.price);
                const costNum = Number(props.costprice);
                const discount = Number.isFinite(costNum) && Number.isFinite(priceNum) && costNum > 0 && costNum > priceNum
                    ? (((costNum - priceNum) / costNum) * 100).toFixed(0)
                    : null;
                return (
                    <div key={props._id} className="w-56 shrink-0 h-fit rounded-xs border-2 border-slate-200 flex flex-col justify-between cursor-pointer hover:bg-slate-100">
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
                            <p className="italic text-sm  text-yellow-700 hover:text-yellow-900 hover:underline">{props.company || <span className="text-gray-400 italic font-light">
                                Company not provided
                            </span>}</p>
                            <p className="text-sm truncate ">{props.title || "No Title"}</p>
                            <div className="flex flex-row items-center gap-2">
                                {discount && (
                                    <p className="text-sm text-[#cc1c39] font-medium"> - {discount}%</p>
                                )}
                                <p className="text-sm font-bold">{props.price != null ? `₹${props.price}` : "No Price"}</p>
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
                            <div className="flex flex-col sm:flex-row gap-2 mt-2 w-full text-sm">
                                <AddToCartButton product={props} className="cursor-pointer w-full sm:flex-1 bg-amber-200 hover:bg-amber-400 rounded-md py-1.5 text-black text-center font-medium transition-colors" />
                                <Link href={`/productsdetails/${props._id}`} className="w-full sm:flex-1">
                                    <button className="cursor-pointer w-full bg-amber-200 hover:bg-amber-400 rounded-md py-1.5 font-medium transition-colors text-center">Buy now</button>
                                </Link>
                            </div>
                        </div>

                    </div>
                );
            })}
        </>
    )
}

