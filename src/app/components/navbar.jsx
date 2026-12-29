"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingBag, User, Search, Heart, Home, Users, Baby } from "lucide-react";
import { useCart } from "../context/CartContext";

const navItems = [
    { label: "MEN", href: "/men" },
    { label: "WOMEN", href: "/women" },
    { label: "KIDS", href: "/kids" },
];

const Navbar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const { cartCount } = useCart();
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        if (trimmed) {
            router.push(`/products?q=${encodeURIComponent(trimmed)}`);
        } else {
            router.push("/products");
        }
    };

    return (
        <>
            {/* Desktop Navbar */}
            <header className="hidden md:flex items-center justify-between px-6 lg:px-10 h-20 bg-white text-slate-900 border-b border-slate-200 w-full fixed top-0 z-30 shadow-xs">
                {/* Left: Logo + MEN / WOMEN / KIDS */}
                <div className="flex items-center gap-8 lg:gap-10 shrink-0">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-pink-500 via-orange-400 to-amber-400 flex items-center justify-center text-white shadow-xs">
                            <ShoppingBag size={20} strokeWidth={2.2} />
                        </div>
                        <span className="text-lg font-extrabold tracking-tight text-slate-900">
                            SZ
                        </span>
                    </Link>

                    <nav aria-label="Main navigation">
                        <ul className="flex items-center gap-7 lg:gap-9">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`text-sm font-bold tracking-wider pb-6 pt-7 inline-block border-b-4 transition-colors ${
                                                isActive
                                                    ? "border-pink-500 text-slate-950"
                                                    : "border-transparent text-slate-800 hover:border-pink-500"
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>

                {/* Center: Search Bar */}
                <form onSubmit={handleSearch} className="relative flex-1 max-w-xl mx-6">
                    <button
                        type="submit"
                        aria-label="Search products"
                        className="absolute left-3.5 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                        <Search size={18} />
                    </button>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for products, brands and more"
                        className="w-full pl-11 pr-4 py-2.5 rounded-md bg-slate-100 border border-transparent text-slate-800 text-sm focus:outline-none focus:bg-white focus:border-slate-300 transition-colors"
                    />
                </form>

                {/* Right: Profile / Wishlist / Bag */}
                <div className="flex items-center gap-6 shrink-0">
                    <Link
                        href="/sellerpage"
                        className="flex flex-col items-center gap-0.5 text-slate-700 hover:text-pink-600 transition-colors"
                    >
                        <User size={20} strokeWidth={1.8} />
                        <span className="text-[11px] font-bold">Profile</span>
                    </Link>

                    <Link
                        href="/products"
                        className="flex flex-col items-center gap-0.5 text-slate-700 hover:text-pink-600 transition-colors"
                    >
                        <Heart size={20} strokeWidth={1.8} />
                        <span className="text-[11px] font-bold">Wishlist</span>
                    </Link>

                    <Link
                        href="/checkout"
                        className="relative flex flex-col items-center gap-0.5 text-slate-700 hover:text-pink-600 transition-colors"
                    >
                        <ShoppingBag size={20} strokeWidth={1.8} />
                        <span className="text-[11px] font-bold">Bag</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white rounded-full text-[10px] w-4.5 h-4.5 flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Mobile Top Header */}
            <header className="flex md:hidden flex-col px-4 pt-3 pb-2.5 gap-2.5 bg-white text-slate-900 border-b border-slate-200 w-full fixed top-0 z-30 shadow-xs">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-pink-500 via-orange-400 to-amber-400 flex items-center justify-center text-white">
                            <ShoppingBag size={18} strokeWidth={2.2} />
                        </div>
                        <span className="text-base font-extrabold tracking-tight text-slate-900">
                            SHOPPING ZONE
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <Link href="/sellerpage" className="text-slate-700 hover:text-pink-600">
                            <User size={21} strokeWidth={1.8} />
                        </Link>
                        <Link href="/checkout" className="relative text-slate-700 hover:text-pink-600">
                            <ShoppingBag size={21} strokeWidth={1.8} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                <form onSubmit={handleSearch} className="relative w-full">
                    <button
                        type="submit"
                        aria-label="Search products"
                        className="absolute left-3 top-2.5 text-slate-400 cursor-pointer"
                    >
                        <Search size={17} />
                    </button>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for products, brands and more"
                        className="w-full pl-10 pr-3 py-2 rounded-md bg-slate-100 text-slate-800 text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-slate-300"
                    />
                </form>
            </header>

            {/* Mobile Bottom Navigation Bar */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] px-4 py-2 h-16 flex items-center justify-around">
                <Link
                    href="/"
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
                        pathname === "/" ? "text-pink-600" : "text-slate-500"
                    }`}
                >
                    <Home size={20} />
                    <span>Home</span>
                </Link>
                <Link
                    href="/men"
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
                        pathname === "/men" ? "text-pink-600" : "text-slate-500"
                    }`}
                >
                    <Users size={20} />
                    <span>Men</span>
                </Link>
                <Link
                    href="/women"
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
                        pathname === "/women" ? "text-pink-600" : "text-slate-500"
                    }`}
                >
                    <Heart size={20} />
                    <span>Women</span>
                </Link>
                <Link
                    href="/kids"
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
                        pathname === "/kids" ? "text-pink-600" : "text-slate-500"
                    }`}
                >
                    <Baby size={20} />
                    <span>Kids</span>
                </Link>
                <Link
                    href="/checkout"
                    className={`relative flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
                        pathname === "/checkout" ? "text-pink-600" : "text-slate-500"
                    }`}
                >
                    <ShoppingBag size={20} />
                    <span>Bag</span>
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-2 bg-pink-500 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold">
                            {cartCount}
                        </span>
                    )}
                </Link>
            </nav>
        </>
    );
};

export default Navbar;
