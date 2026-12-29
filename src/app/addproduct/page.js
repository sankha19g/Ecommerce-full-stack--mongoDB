"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, SUBCATEGORIES, normalizeTags } from "../lib/categories";

export default function AddProductPage() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [price, setPrice] = useState("");
    const [costprice, setCostprice] = useState("");
    const [rating, setRating] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [subcategory, setSubcategory] = useState("");
    const [tagsInput, setTagsInput] = useState("");

    const availableSubcategories = SUBCATEGORIES[category] || [];

    const handleCategoryChange = (value) => {
        setCategory(value);
        setSubcategory("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || price === "" || costprice === "" || rating === "" || !image.trim()) {
            alert("Please fill all required fields");
            return;
        }
        const priceNum = Number(price);
        const costpriceNum = Number(costprice);
        const ratingNum = Number(rating);

        if (!Number.isFinite(priceNum) || priceNum < 0) {
            alert("Price must be a valid non-negative number");
            return;
        }
        if (!Number.isFinite(costpriceNum) || costpriceNum < 0) {
            alert("Cost price must be a valid non-negative number");
            return;
        }
        if (!Number.isFinite(ratingNum) || ratingNum < 0 || ratingNum > 5) {
            alert("Rating must be a number between 0 and 5");
            return;
        }

        try {
            const res = await fetch('/api/products', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: title.trim(),
                    company: company.trim(),
                    price: priceNum,
                    costprice: costpriceNum,
                    rating: ratingNum,
                    image: image.trim(),
                    category,
                    subcategory: availableSubcategories.length > 0 ? subcategory : "",
                    tags: normalizeTags(tagsInput),
                })
            });
            if (res.ok) {
                router.refresh();
                router.push("/sellerpage");
            } else {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || "Failed to add product");
            }
        } catch (err) {
            console.error(err);
            alert(err.message || "Failed to add product");
        }
    };

    const inputStyle =
        "border-2 m-2 p-2 border-slate-300 rounded-lg bg-slate-100 focus:bg-slate-200";

    const labelstyle =
        "ml-2 text-md font-bold";

    return (
        <div className="mt-20 lg:mt-30 mb-10 pb-16 flex flex-col items-center ">
            <h1 className="text-4xl lg:text-7xl m-5">Add Products Here</h1>

            <form onSubmit={handleSubmit} className="flex flex-col w-[90%] lg:w-[50%] border border-slate-200 rounded-xl p-10">

                <label className={labelstyle}>Product Name</label>
                <input
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                    className={inputStyle}
                    type="text"
                    placeholder="Product Name"
                />

                <label className={labelstyle}>Company Name</label>
                <input
                    onChange={(e) => setCompany(e.target.value)}
                    value={company}
                    className={inputStyle}
                    type="text"
                    placeholder="Company Name"
                />

                <label className={labelstyle}>Category</label>
                <select
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    value={category}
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
                            onChange={(e) => setSubcategory(e.target.value)}
                            value={subcategory}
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
                    onChange={(e) => setTagsInput(e.target.value)}
                    value={tagsInput}
                    className={inputStyle}
                    type="text"
                    placeholder="e.g. casual, cotton, summer, men"
                />

                <label className={labelstyle}>Price</label>
                <input
                    onChange={(e) => setPrice(e.target.value)}
                    value={price}
                    className={inputStyle}
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Price"
                />

                <label className={labelstyle}>Cost Price</label>
                <input
                    onChange={(e) => setCostprice(e.target.value)}
                    value={costprice}
                    className={inputStyle}
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Cost Price"
                />


                <label className={labelstyle}>Product Rating</label>
                <input
                    onChange={(e) => setRating(e.target.value)}
                    value={rating}
                    className={inputStyle}
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="Product Rating (0-5)"
                />



                <label className={labelstyle}>Image Link</label>
                <input
                    onChange={(e) => setImage(e.target.value)}
                    value={image}
                    className={inputStyle}
                    type="text"
                    placeholder="Image URL"
                />

                <button type="submit" className="border-2 m-2 py-2 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 cursor-pointer" >
                    Add Product
                </button>

            </form>
        </div>
    );
}