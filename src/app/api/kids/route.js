import connectMongoDB from "../../../../lib/mongodb";
import KidProduct from "../../../../models/kidProduct";
import { NextResponse } from "next/server";
import { normalizeTags } from "../../lib/categories";
import { invalidateProductCache } from "../../lib/cachedProducts";

export async function GET() {
    try {
        await connectMongoDB();
        const products = await KidProduct.find().sort({ createdAt: -1 });
        return NextResponse.json({ products }, { status: 200 });
    } catch (error) {
        console.error("Error getting kids products:", error);
        return NextResponse.json({ message: error.message || "Failed to fetch kids products" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const title = typeof body.title === "string" ? body.title.trim() : "";
        const company = typeof body.company === "string" ? body.company.trim() : "";
        const image = typeof body.image === "string" ? body.image.trim() : "";
        const category = typeof body.category === "string" ? body.category.trim() : "";
        const subcategory = typeof body.subcategory === "string" ? body.subcategory.trim() : "";
        const tags = normalizeTags(body.tags);
        const price = Number(body.price);
        const costprice = Number(body.costprice);
        const rating = Number(body.rating);

        if (!title || !image || !Number.isFinite(price) || !Number.isFinite(costprice) || !Number.isFinite(rating)) {
            return NextResponse.json({ message: "Invalid product fields" }, { status: 400 });
        }

        await connectMongoDB();
        const product = await KidProduct.create({
            title,
            company,
            price,
            costprice,
            image,
            rating: Math.max(0, Math.min(5, rating)),
            category,
            subcategory,
            tags,
        });
        invalidateProductCache("kids");
        return NextResponse.json({ message: "Kids product created", product }, { status: 201 });
    } catch (error) {
        console.error("Error creating kids product:", error);
        return NextResponse.json({ message: error.message || "Failed to create kids product" }, { status: 500 });
    }
}
