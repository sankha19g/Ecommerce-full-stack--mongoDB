'use client';
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [toast, setToast] = useState({ show: false, message: "" });

    // Load cart from localStorage on mount
    useEffect(() => {
        try {
            const raw = localStorage.getItem("cart");
            const storedCart = raw ? JSON.parse(raw) : [];
            setCart(Array.isArray(storedCart) ? storedCart : []);
        } catch {
            setCart([]);
        }
    }, []);

    // Helper to save cart and update state safely
    const updateCart = (updater) => {
        setCart((prevCart) => {
            const newCart = typeof updater === "function" ? updater(prevCart) : updater;
            try {
                localStorage.setItem("cart", JSON.stringify(newCart));
            } catch {
                // Ignore storage quota / privacy mode errors
            }
            return newCart;
        });
    };

    // Calculate total quantity of items in the cart
    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

    const addToCart = (product, quantity = 1) => {
        if (!product || !product._id) return;
        const safeQty = Math.max(1, Number(quantity) || 1);

        updateCart((prevCart) => {
            const existingIndex = prevCart.findIndex((item) => item._id === product._id);
            if (existingIndex !== -1) {
                return prevCart.map((item, idx) =>
                    idx === existingIndex
                        ? { ...item, quantity: (item.quantity || 1) + safeQty }
                        : item
                );
            }
            return [
                ...prevCart,
                {
                    _id: product._id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity: safeQty,
                },
            ];
        });

        // Show Toast
        setToast({ show: true, message: `"${product.title || "Item"}" added to cart!` });
    };

    const removeFromCart = (id) => {
        updateCart((prevCart) => prevCart.filter((item) => item._id !== id));
    };

    const increaseQuantity = (id) => {
        updateCart((prevCart) =>
            prevCart.map((item) =>
                item._id === id
                    ? { ...item, quantity: (item.quantity || 1) + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (id) => {
        updateCart((prevCart) =>
            prevCart.map((item) => {
                if (item._id === id) {
                    const newQty = (item.quantity || 1) - 1;
                    return { ...item, quantity: Math.max(1, newQty) };
                }
                return item;
            })
        );
    };

    const clearCart = () => {
        updateCart([]);
    };

    // Auto hide toast after 3 seconds
    useEffect(() => {
        if (toast.show) {
            const timer = setTimeout(() => {
                setToast({ show: false, message: "" });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [toast.show]);

    return (
        <CartContext.Provider value={{ 
            cart, 
            cartCount, 
            addToCart, 
            removeFromCart, 
            increaseQuantity, 
            decreaseQuantity, 
            clearCart,
            toast, 
            setToast 
        }}>
            {children}
            {/* Elegant glassmorphism toast message at top right */}
            {toast.show && (
                <div className="fixed top-24 right-5 z-50 bg-[#121c26]/95 border border-slate-700 text-white px-5 py-3.5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.25)] flex items-center gap-3 backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 max-w-sm">
                    <div className="bg-orange-500 rounded-full p-1.5 flex items-center justify-center animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <span className="font-sans text-sm font-semibold tracking-wide">{toast.message}</span>
                </div>
            )}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return ctx;
}
