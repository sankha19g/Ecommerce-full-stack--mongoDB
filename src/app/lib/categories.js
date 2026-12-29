export const CATEGORIES = [
    "Shoes",
    "Bottoms",
    "Top wear",
    "Bags",
    "Electronics",
];

export const SUBCATEGORIES = {
    "Top wear": ["Shirt", "T-shirt", "Jackets", "Sweater"],
    "Bottoms": ["Jeans", "Trousers", "Formal"],
};

export const SECTIONS_CONFIG = {
    men: {
        key: "men",
        label: "Men",
        heading: "Men's Collection",
        subheading: "Shoes, bottom wear, top wear, bags & everyday tech",
        basePath: "/men",
        categories: ["Shoes", "Bottoms", "Top wear", "Bags", "Electronics"],
        subcategories: {
            "Top wear": ["Shirt", "T-shirt", "Jackets", "Sweater"],
            "Bottoms": ["Jeans", "Trousers", "Formal"],
        },
        categoryMeta: {
            All: { label: "All", image: null, bg: "from-slate-100 to-amber-100" },
            Shoes: {
                label: "Shoes",
                image: "https://m.media-amazon.com/images/I/41OQXNnmjOL._AC_UL480_QL65_.jpg",
                bg: "from-purple-200 to-indigo-100",
            },
            Bottoms: {
                label: "Bottoms",
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
                bg: "from-pink-100 to-violet-100",
            },
            "Top wear": {
                label: "Top Wear",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
                bg: "from-sky-100 to-blue-200",
            },
            Bags: {
                label: "Bags",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
                bg: "from-orange-100 to-rose-100",
            },
            Electronics: {
                label: "Electronics",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
                bg: "from-amber-100 to-pink-100",
            },
        },
    },
    women: {
        key: "women",
        label: "Women",
        heading: "Women's Collection",
        subheading: "Ethnic wear, western wear, handbags, footwear & watches",
        basePath: "/women",
        categories: ["Ethnic Wear", "Western Wear", "Handbags", "Footwear", "Watches"],
        subcategories: {
            "Ethnic Wear": ["Sarees", "Kurtas", "Lehengas"],
            "Western Wear": ["Dresses", "Tops", "Jeans"],
            Footwear: ["Heels", "Flats", "Sneakers"],
        },
        categoryMeta: {
            All: { label: "All", image: null, bg: "from-pink-50 to-amber-50" },
            "Ethnic Wear": {
                label: "Ethnic Wear",
                image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
                bg: "from-amber-100 to-rose-100",
            },
            "Western Wear": {
                label: "Western Wear",
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
                bg: "from-pink-100 to-purple-100",
            },
            Handbags: {
                label: "Handbags",
                image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
                bg: "from-orange-100 to-amber-100",
            },
            Footwear: {
                label: "Footwear",
                image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
                bg: "from-rose-100 to-pink-100",
            },
            Watches: {
                label: "Watches",
                image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80",
                bg: "from-sky-100 to-violet-100",
            },
        },
    },
    kids: {
        key: "kids",
        label: "Kids",
        heading: "Kids' Collection",
        subheading: "Playful styles for boys, girls, infants & little explorers",
        basePath: "/kids",
        categories: [
            "Boys Clothing",
            "Girls Clothing",
            "Infant Essentials",
            "Kids Footwear",
            "Toys & Bags",
        ],
        subcategories: {
            "Boys Clothing": ["T-Shirts", "Shirts", "Shorts"],
            "Girls Clothing": ["Frocks", "Sets", "Leggings"],
        },
        categoryMeta: {
            All: { label: "All", image: null, bg: "from-sky-50 to-amber-50" },
            "Boys Clothing": {
                label: "Boys Clothing",
                image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
                bg: "from-sky-100 to-indigo-100",
            },
            "Girls Clothing": {
                label: "Girls Clothing",
                image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
                bg: "from-pink-100 to-rose-100",
            },
            "Infant Essentials": {
                label: "Infant Essentials",
                image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
                bg: "from-amber-100 to-pink-100",
            },
            "Kids Footwear": {
                label: "Kids Footwear",
                image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80",
                bg: "from-emerald-100 to-sky-100",
            },
            "Toys & Bags": {
                label: "Toys & Bags",
                image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&q=80",
                bg: "from-purple-100 to-amber-100",
            },
        },
    },
};

export function normalizeTags(input) {
    if (Array.isArray(input)) {
        return [...new Set(input.map((t) => String(t).trim().toLowerCase()).filter(Boolean))];
    }
    if (typeof input === "string") {
        return [
            ...new Set(
                input
                    .split(",")
                    .map((t) => t.trim().toLowerCase())
                    .filter(Boolean)
            ),
        ];
    }
    return [];
}

export function matchesProductFilters(product, { category = "", subcategory = "", q = "" } = {}) {
    const cat = category.trim().toLowerCase();
    const sub = subcategory.trim().toLowerCase();
    const query = q.trim().toLowerCase();

    if (cat && cat !== "all") {
        if ((product.category || "").toLowerCase() !== cat) {
            return false;
        }
    }

    if (sub && sub !== "all") {
        if ((product.subcategory || "").toLowerCase() !== sub) {
            return false;
        }
    }

    if (query) {
        const terms = query.split(/\s+/).filter(Boolean);
        const tags = Array.isArray(product.tags) ? product.tags : [];
        const haystack = [
            product.title,
            product.company,
            product.category,
            product.subcategory,
            ...tags,
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        return terms.every((term) => haystack.includes(term));
    }

    return true;
}
