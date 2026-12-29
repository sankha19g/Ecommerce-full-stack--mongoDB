import { Plus } from "lucide-react";
import Link from "next/link";
import Deletebtn from "../components/deletebtn";
import { getMainProducts } from "../lib/cachedProducts";

export const dynamic = "force-dynamic";

export default async function SellerPage() {
    const products = await getMainProducts();
    const error = null;

    return (
        <div className="w-full max-w-5xl mx-auto px-4 pt-28 md:pt-32 pb-24">
            <h1 className="text-center text-3xl md:text-4xl font-extrabold text-slate-900">Your Products Database</h1>
            <div className="flex flex-row mt-5 mb-5">
                <Link href="/addproduct">
                    <button className="cursor-pointer px-4 py-2 bg-amber-500 hover:bg-amber-700 rounded-md text-black flex flex-row items-center gap-2 font-medium transition-colors">
                        <Plus className="size-5" />Add Product
                    </button>
                </Link>
            </div>
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700 font-semibold">
                    {error}
                </div>
            )}
            {!error && products.length === 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600 font-medium">
                    No products found. Click &quot;Add Product&quot; to create one.
                </div>
            )}
            {products.map((props) => (
                <div key={props._id} className="mb-5">
                    <div className="w-full h-fit flex flex-row gap-4 border border-slate-200 p-3 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
                        <div className="border border-slate-200 w-32 sm:w-48 h-32 sm:h-48 overflow-hidden rounded-md flex-shrink-0 bg-slate-100 flex items-center justify-center">
                            {props.image ? (
                                <img src={props.image} alt={props.title || "Product"} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                                <span className="text-xs text-slate-400">No image</span>
                            )}
                        </div>
                        <div className="flex-1 h-fit pl-2">
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Title: <span className="font-normal">{props.title || <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Company Name: <span className="font-normal">{props.company || <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Category: <span className="font-normal">{props.category || <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            {props.subcategory && (
                                <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Subcategory: <span className="font-normal">{props.subcategory}</span></p>
                            )}
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Price: <span className="font-normal">{props.price != null ? `₹${props.price}` : <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Cost Price: <span className="font-normal">{props.costprice != null ? `₹${props.costprice}` : <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            <p className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1">Rating: <span className="font-normal">{props.rating != null ? props.rating : <span className="text-red-600 italic font-light">Not Available</span>}</span></p>
                            <div className="font-bold text-sm lg:text-lg border-b border-slate-100 py-1 flex flex-wrap items-center gap-1.5">
                                <span>Tags:</span>
                                {Array.isArray(props.tags) && props.tags.length > 0 ? (
                                    props.tags.map((tag) => (
                                        <span key={tag} className="text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full">
                                            #{tag}
                                        </span>
                                    ))
                                ) : (
                                    <span className="font-normal text-red-600 italic text-sm">None</span>
                                )}
                            </div>
                            <div className="flex flex-row gap-2 mt-3">
                                <Link href={`/editproduct/${props._id}`}>
                                    <button className="cursor-pointer px-4 py-1.5 bg-amber-500 hover:bg-amber-700 rounded-md font-medium text-sm transition-colors">Edit</button>
                                </Link>
                                <Deletebtn id={props._id} />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}