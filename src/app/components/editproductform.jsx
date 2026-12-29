"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, SUBCATEGORIES, normalizeTags } from "../lib/categories";

export default function EditProductForm({
    id,
    title,
    company,
    price,
    costprice,
    image,
    rating,
    category,
    subcategory,
    tags,
}) {
    const router = useRouter();

    const [newTitle, setNewTitle] = useState(title ?? "");
    const [newCompany, setNewCompany] = useState(company ?? "");
    const [newPrice, setNewPrice] = useState(price ?? "");
    const [newCostPrice, setNewCostPrice] = useState(costprice ?? "");
    const [newImage, setNewImage] = useState(image ?? "");
    const [newRating, setNewRating] = useState(rating ?? "");
    const [newCategory, setNewCategory] = useState(category || CATEGORIES[0]);
    const [newSubcategory, setNewSubcategory] = useState(subcategory ?? "");
    const [newTagsInput, setNewTagsInput] = useState(
        Array.isArray(tags) ? tags.join(", ") : ""
    );

    const availableSubcategories = SUBCATEGORIES[newCategory] || [];

    const handleCategoryChange = (value) => {
        setNewCategory(value);
        setNewSubcategory("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newImage.trim()) {
            alert("Product name and image URL are required");
            return;
        }
        const priceNum = Number(newPrice);
        const costpriceNum = Number(newCostPrice);
        const ratingNum = Number(newRating);

        if (newPrice === "" || !Number.isFinite(priceNum) || priceNum < 0) {
            alert("Price must be a valid non-negative number");
            return;
        }
        if (newCostPrice === "" || !Number.isFinite(costpriceNum) || costpriceNum < 0) {
            alert("Cost price must be a valid non-negative number");
            return;
        }
        if (newRating === "" || !Number.isFinite(ratingNum) || ratingNum < 0 || ratingNum > 5) {
            alert("Rating must be a number between 0 and 5");
            return;
        }

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    newTitle: newTitle.trim(),
                    newCompany: newCompany.trim(),
                    newPrice: priceNum,
                    newCostprice: costpriceNum,
                    newImage: newImage.trim(),
                    newRating: ratingNum,
                    newCategory,
                    newSubcategory: availableSubcategories.length > 0 ? newSubcategory : "",
                    newTags: normalizeTags(newTagsInput),
                })
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || "Failed to update product");
            }
            router.refresh();
            router.push("/sellerpage");
        } catch (error) {
            console.error(error);
            alert(error.message || "Failed to update product");
        }
    };

    const inputStyle =
        "border-2 m-2 p-2 border-slate-300 rounded-lg bg-slate-100 focus:bg-slate-200";

    const labelstyle =
        "ml-2 text-md font-bold";

    return (
        <div className="pt-28 md:pt-32 pb-24 flex flex-col items-center w-full px-4">
            <h1 className="text-3xl lg:text-5xl font-extrabold m-5 text-slate-900">Edit Product</h1>

            <form onSubmit={handleSubmit} className="flex flex-col w-[90%] lg:w-[50%] border border-slate-200 rounded-xl p-10">

                <label className={labelstyle}>Product Name</label>
                <input
                    onChange={(e) => setNewTitle(e.target.value)}
                    value={newTitle}
                    className={inputStyle}
                    type="text"
                    placeholder="Product Name"
                />

                <label className={labelstyle}>Company Name</label>
                <input
                    onChange={(e) => setNewCompany(e.target.value)}
                    value={newCompany}
                    className={inputStyle}
                    type="text"
                    placeholder="Company Name"
                />

                <label className={labelstyle}>Category</label>
                <select
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    value={newCategory}
                    className={inputStyle}
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                {availableSubcategories.length > 0 && (
                    <>
                        <label className={labelstyle}>Subcategory</label>
                        <select
                            onChange={(e) => setNewSubcategory(e.target.value)}
                            value={newSubcategory}
                            className={inputStyle}
                        >
                            <option value="">Select subcategory</option>
                            {availableSubcategories.map((sub) => (
                                <option key={sub} value={sub}>{sub}</option>
                            ))}
                        </select>
                    </>
                )}

                <label className={labelstyle}>Tags (comma separated)</label>
                <input
                    onChange={(e) => setNewTagsInput(e.target.value)}
                    value={newTagsInput}
                    className={inputStyle}
                    type="text"
                    placeholder="e.g. casual, cotton, summer, men"
                />

                <label className={labelstyle}>Price</label>
                <input
                    onChange={(e) => setNewPrice(e.target.value)}
                    value={newPrice}
                    className={inputStyle}
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Price"
                />

                <label className={labelstyle}>Cost Price</label>
                <input
                    onChange={(e) => setNewCostPrice(e.target.value)}
                    value={newCostPrice}
                    className={inputStyle}
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Cost Price"
                />


                <label className={labelstyle}>Product Rating</label>
                <input
                    onChange={(e) => setNewRating(e.target.value)}
                    value={newRating}
                    className={inputStyle}
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="Product Rating (0-5)"
                />



                <label className={labelstyle}>Image Link</label>
                <input
                    onChange={(e) => setNewImage(e.target.value)}
                    value={newImage}
                    className={inputStyle}
                    type="text"
                    placeholder="Image URL"
                />

                <button type="submit" className="cursor-pointer m-2 mt-4 bg-amber-500 hover:bg-amber-600 text-black py-2.5 rounded-lg font-bold transition-colors shadow-sm" >
                    Save Changes
                </button>

            </form>
        </div>
    );
}