import Link from "next/link";

const SHOP_CATEGORIES = [
    {
        title: "Ethnic Wear",
        offer: "50-80% OFF",
        href: "/women?category=Ethnic%20Wear",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    },
    {
        title: "Casual Wear",
        offer: "40-80% OFF",
        href: "/men?category=Top%20wear&subcategory=Shirt",
        image: "https://images-eu.ssl-images-amazon.com/images/I/61qMMGkDHfL._AC_SR300,375,0,C_BR3_.jpg",
    },
    {
        title: "Men's Activewear",
        offer: "30-70% OFF",
        href: "/men?category=Shoes",
        image: "https://m.media-amazon.com/images/I/41OQXNnmjOL._AC_UL480_QL65_.jpg",
    },
    {
        title: "Western Wear",
        offer: "40-80% OFF",
        href: "/women?category=Western%20Wear",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    },
    {
        title: "Handbags",
        offer: "40-70% OFF",
        href: "/women?category=Handbags",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    },
    {
        title: "Kids' Wear",
        offer: "30-60% OFF",
        href: "/kids?category=Boys%20Clothing",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    },
    {
        title: "Bottoms & Jeans",
        offer: "35-65% OFF",
        href: "/men?category=Bottoms",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    },
    {
        title: "Women's Heels",
        offer: "40-70% OFF",
        href: "/women?category=Footwear",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    },
    {
        title: "Watches",
        offer: "30-60% OFF",
        href: "/women?category=Watches",
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80",
    },
    {
        title: "Infant Essentials",
        offer: "25-55% OFF",
        href: "/kids?category=Infant%20Essentials",
        image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    },
    {
        title: "Bags & Backpacks",
        offer: "35-70% OFF",
        href: "/men?category=Bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    },
    {
        title: "Toys & Games",
        offer: "20-50% OFF",
        href: "/kids?category=Toys%20%26%20Bags",
        image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&q=80",
    },
];

export default function ShopByCategory() {
    return (
        <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[0.18em] text-slate-800 mb-8 text-center sm:text-left">
                Shop by Category
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
                {SHOP_CATEGORIES.map((item) => (
                    <Link
                        key={item.title}
                        href={item.href}
                        className="group flex flex-col bg-white border-2 border-amber-200/80 rounded-xs overflow-hidden hover:shadow-md hover:border-amber-400 transition-all duration-200"
                    >
                        <div className="w-full h-44 sm:h-48 overflow-hidden bg-slate-100">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center text-center py-3 px-2 bg-gradient-to-b from-white to-amber-50/40">
                            <span className="text-xs sm:text-sm font-medium text-slate-800 truncate w-full">
                                {item.title}
                            </span>
                            <span className="text-sm sm:text-base font-extrabold text-slate-950 mt-0.5">
                                {item.offer}
                            </span>
                            <span className="text-xs font-medium text-slate-600 group-hover:text-pink-600 mt-0.5 transition-colors">
                                Shop Now
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
