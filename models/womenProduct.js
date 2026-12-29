import mongoose, { Schema } from "mongoose";

const womenProductSchema = new Schema(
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
        collection: "women_products",
    }
);

const WomenProduct =
    mongoose.models.WomenProduct || mongoose.model("WomenProduct", womenProductSchema);

export default WomenProduct;
