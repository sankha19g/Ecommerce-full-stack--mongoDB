import mongoose from "mongoose";
import connectMongoDB from "../../../../../lib/mongodb";
import Product from "../../../../../models/product";
import { NextResponse } from "next/server";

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
        console.error("Error getting product details:", error);
        return NextResponse.json({ message: error.message || "Failed to get product details" }, { status: 500 });
    }
}
