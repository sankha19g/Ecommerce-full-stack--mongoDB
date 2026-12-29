import mongoose from "mongoose";
import connectMongoDB from "../../../../lib/mongodb";
import Product from "../../../../models/product";
import { NextResponse } from "next/server";
import { normalizeTags } from "../../lib/categories";
import { invalidateProductCache } from "../../lib/cachedProducts";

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

        if (!title || !image) {
            return NextResponse.json({ message: "Title and image are required" }, { status: 400 });
        }
        if (!Number.isFinite(price) || price < 0) {
            return NextResponse.json({ message: "Price must be a valid non-negative number" }, { status: 400 });
        }
        if (!Number.isFinite(costprice) || costprice < 0) {
            return NextResponse.json({ message: "Cost price must be a valid non-negative number" }, { status: 400 });
        }
        if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
            return NextResponse.json({ message: "Rating must be a number between 0 and 5" }, { status: 400 });
        }

        await connectMongoDB();
        const product = await Product.create({
            title,
            company,
            price,
            costprice,
            image,
            rating,
            category,
            subcategory,
            tags,
        });
        invalidateProductCache("main");

        return NextResponse.json({ message: "Product created", product }, { status: 201 });
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json({ message: error.message || "Failed to create product" }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectMongoDB();
        const products = await Product.find().sort({ createdAt: -1 });
        return NextResponse.json({ products }, { status: 200 });
    } catch (error) {
        console.error("Error getting products:", error);
        return NextResponse.json({ message: error.message || "Failed to fetch products" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const id = request.nextUrl.searchParams.get("id");
        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
        }

        await connectMongoDB();
        const deleted = await Product.findByIdAndDelete(id);
        if (!deleted) {
            return NextResponse.json({ message: "Product not found" }, { status: 404 });
        }
        invalidateProductCache("main");
        return NextResponse.json({ message: "Product deleted" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting product:", error);
        return NextResponse.json({ message: error.message || "Failed to delete product" }, { status: 500 });
    }
}