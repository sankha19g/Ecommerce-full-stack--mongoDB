import mongoose from "mongoose";
import connectMongoDB from "../../../../../lib/mongodb";
import Product from "../../../../../models/product";
import { NextResponse } from "next/server";
import { normalizeTags } from "../../../lib/categories";
import { invalidateProductCache } from "../../../lib/cachedProducts";

export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
        }

        const body = await request.json();
        const title = typeof body.newTitle === "string" ? body.newTitle.trim() : undefined;
        const company = typeof body.newCompany === "string" ? body.newCompany.trim() : undefined;
        const image = typeof body.newImage === "string" ? body.newImage.trim() : undefined;
        const category = typeof body.newCategory === "string" ? body.newCategory.trim() : undefined;
        const subcategory = typeof body.newSubcategory === "string" ? body.newSubcategory.trim() : undefined;
        const rawCostprice = body.newCostprice ?? body.newCostPrice;

        const updateData = {};
        if (title !== undefined) {
            if (!title) {
                return NextResponse.json({ message: "Title cannot be empty" }, { status: 400 });
            }
            updateData.title = title;
        }
        if (company !== undefined) updateData.company = company;
        if (category !== undefined) updateData.category = category;
        if (subcategory !== undefined) updateData.subcategory = subcategory;
        if (body.newTags !== undefined) {
            updateData.tags = normalizeTags(body.newTags);
        }
        if (image !== undefined) {
            if (!image) {
                return NextResponse.json({ message: "Image URL cannot be empty" }, { status: 400 });
            }
            updateData.image = image;
        }
        if (body.newPrice !== undefined && body.newPrice !== "") {
            const price = Number(body.newPrice);
            if (!Number.isFinite(price) || price < 0) {
                return NextResponse.json({ message: "Price must be a valid non-negative number" }, { status: 400 });
            }
            updateData.price = price;
        }
        if (rawCostprice !== undefined && rawCostprice !== "") {
            const costprice = Number(rawCostprice);
            if (!Number.isFinite(costprice) || costprice < 0) {
                return NextResponse.json({ message: "Cost price must be a valid non-negative number" }, { status: 400 });
            }
            updateData.costprice = costprice;
        }
        if (body.newRating !== undefined && body.newRating !== "") {
            const rating = Number(body.newRating);
            if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
                return NextResponse.json({ message: "Rating must be a number between 0 and 5" }, { status: 400 });
            }
            updateData.rating = rating;
        }

        await connectMongoDB();
        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { returnDocument: "after", runValidators: true });
        if (!updatedProduct) {
            return NextResponse.json({ message: "Product not found" }, { status: 404 });
        }
        invalidateProductCache("main");
        return NextResponse.json({ message: "Product Edited", product: updatedProduct }, { status: 200 });
    } catch (error) {
        console.error("Error editing product:", error);
        return NextResponse.json({ message: error.message || "Failed to edit product" }, { status: 500 });
    }
}

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
        }

        await connectMongoDB();
        const product = await Product.findById(id);
        if (!product) {
            return NextResponse.json({ message: "Product not found" }, { status: 404 });
        }
        return NextResponse.json({ product }, { status: 200 });
    } catch (error) {
        console.error("Error getting product:", error);
        return NextResponse.json({ message: error.message || "Failed to get product" }, { status: 500 });
    }
}