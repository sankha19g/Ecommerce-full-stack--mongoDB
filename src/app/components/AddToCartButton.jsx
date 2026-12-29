"use client";
import { useCart } from "../context/CartContext";

export default function AddToCartButton({ product, className }) {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product, 1);
    };

    return (
        <button 
            onClick={handleAddToCart}
            className={className}
        >
            Add to cart
        </button>
    );
}
