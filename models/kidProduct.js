import mongoose, { Schema } from "mongoose";

const kidProductSchema = new Schema(
    {
        title: String,
        price: Number,
        costprice: Number,
        image: String,
        rating: Number,
        company: String,
        category: String,
        subcategory: String,
        tags: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
        collection: "kid_products",
    }
);

const KidProduct =
    mongoose.models.KidProduct || mongoose.model("KidProduct", kidProductSchema);

export default KidProduct;
