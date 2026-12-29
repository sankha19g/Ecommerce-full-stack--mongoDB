"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BANNERS = [
    {
        id: "handbags",
        brand: "CAPRESE",
        title: "HANDBAGS",
        subtitle: "Min. 60% Off",
        href: "/women?category=Handbags",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&q=80",
        bg: "from-stone-50 to-amber-50",
    },
    {
        id: "watches",
        brand: "TIMEX",
        title: "WATCHES",
        subtitle: "Up to 50% Off",
        href: "/women?category=Watches",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200&q=80",
        bg: "from-slate-50 to-stone-100",
    },
    {
        id: "shoes",
        brand: "CAMPUS",
        title: "SNEAKERS",
        subtitle: "Up to 65% Off",
        href: "/men?category=Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80",
        bg: "from-rose-50 to-orange-50",
    },
    {
        id: "headphones",
        brand: "SONY",
        title: "AUDIO GEAR",
        subtitle: "Min. 40% Off",
        href: "/men?category=Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
        bg: "from-amber-50 to-yellow-50",
    },
    {
        id: "jackets",
        brand: "ROADSTER",
        title: "JACKETS",
        subtitle: "Up to 55% Off",
        href: "/men?category=Top%20wear&subcategory=Jackets",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&q=80",
        bg: "from-stone-100 to-slate-50",
    },
];

export default function HeroBanner() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % BANNERS.length);
        }, 4500);
        return () => clearInterval(timer);
    }, []);

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
    };

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    };

    const current = BANNERS[activeIndex];

    return (
        <div className="relative w-full overflow-hidden bg-white border-b border-slate-200 group">
            <Link href={current.href} className="block w-full">
                <div className={`grid grid-cols-1 md:grid-cols-12 min-h-[340px] sm:min-h-[420px] md:min-h-[460px] bg-gradient-to-r ${current.bg}`}>
                    {/* Left Image */}
                    <div className="md:col-span-7 lg:col-span-8 relative h-64 sm:h-80 md:h-[460px] overflow-hidden">
                        <img
                            src={current.image}
                            alt={current.title}
                            className="w-full h-full object-cover object-center transition-all duration-500"
                        />
                        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-xs font-bold tracking-[0.2em] text-slate-800 shadow-sm rounded-xs">
                            {current.brand}
                        </span>
                    </div>

                    {/* Right Minimalist Editorial Panel */}
                    <div className="md:col-span-5 lg:col-span-4 bg-white flex flex-col justify-center px-8 sm:px-12 py-8 md:py-12">
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide text-slate-900">
                            {current.title}
                        </h2>
                        <p className="font-serif text-xl sm:text-2xl text-slate-700 mt-3">
                            {current.subtitle}
                        </p>
                        <div className="w-full h-px bg-slate-200 my-6" />
                        <span className="inline-flex items-center text-sm font-medium text-slate-500 group-hover:text-pink-600 transition-colors">
                            + Explore
                        </span>
                    </div>
                </div>
            </Link>

            {/* Left / Right Arrows */}
            <button
                type="button"
                aria-label="Previous banner"
                onClick={prevSlide}
                className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white shadow-md flex items-center justify-center text-slate-700 transition-opacity"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                type="button"
                aria-label="Next banner"
                onClick={nextSlide}
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white shadow-md flex items-center justify-center text-slate-700 transition-opacity"
            >
                <ChevronRight size={20} />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {BANNERS.map((banner, idx) => (
                    <button
                        key={banner.id}
                        type="button"
                        aria-label={`Show ${banner.title} banner`}
                        onClick={() => setActiveIndex(idx)}
                        className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                            idx === activeIndex
                                ? "w-6 bg-slate-900"
                                : "w-2 bg-slate-400/70 hover:bg-slate-600"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}
