import mongoose from "mongoose";
import EditProductForm from "@/app/components/editproductform";
import connectMongoDB from "../../../../lib/mongodb";
import Product from "../../../../models/product";

export const dynamic = "force-dynamic";

const getProductById = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { product: null, error: null };
    }
    try {
        await connectMongoDB();
        const product = await Product.findById(id).lean();
        if (!product) {
            return { product: null, error: null };
        }
        return { product: JSON.parse(JSON.stringify(product)), error: null };
    } catch (error) {
        console.error("Error fetching product for edit:", error);
        return { product: null, error: "Unable to load product right now. Please check database connectivity." };
    }
};

export default async function EditProductPage({ params }) {
    const { id } = await params;
    const { product, error } = await getProductById(id);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center mt-32 p-10">
                <h1 className="text-center text-3xl font-bold text-red-600">Unable to Load Product</h1>
                <p className="text-slate-500 mt-2">{error}</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex flex-col justify-center items-center mt-32 p-10">
                <h1 className="text-center text-3xl font-bold text-red-600">Product Not Found</h1>
                <p className="text-slate-500 mt-2">The product you are trying to edit does not exist or has been removed.</p>
            </div>
        );
    }

    const { _id, title, company, price, costprice, image, rating, category, subcategory, tags } = product;
    return (
        <EditProductForm
            id={_id}
            title={title}
            company={company}
            price={price}
            costprice={costprice}
            image={image}
            rating={rating}
            category={category}
            subcategory={subcategory}
            tags={tags}
        />
    );
}