import mongoose, { Schema } from "mongoose";

const menProductSchema = new Schema(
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
        collection: "men_products",
    }
);

const MenProduct =
    mongoose.models.MenProduct || mongoose.model("MenProduct", menProductSchema);

export default MenProduct;
