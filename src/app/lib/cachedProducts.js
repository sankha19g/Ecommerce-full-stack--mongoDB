import connectMongoDB from "../../../lib/mongodb";
import Product from "../../../models/product";
import MenProduct from "../../../models/menProduct";
import WomenProduct from "../../../models/womenProduct";
import KidProduct from "../../../models/kidProduct";
import menFallback from "../data/menProducts.json";
import womenFallback from "../data/womenProducts.json";
import kidsFallback from "../data/kidsProducts.json";

const CACHE_TTL_MS = 30 * 1000; // 30 seconds

const store =
    globalThis._productCache ||
    (globalThis._productCache = {
        main: { data: null, ts: 0 },
        men: { data: null, ts: 0 },
        women: { data: null, ts: 0 },
        kids: { data: null, ts: 0 },
    });

function isFresh(entry) {
    return entry && entry.data !== null && Date.now() - entry.ts < CACHE_TTL_MS;
}

export function invalidateProductCache(section) {
    if (section && store[section]) {
        store[section] = { data: null, ts: 0 };
        return;
    }
    store.main = { data: null, ts: 0 };
    store.men = { data: null, ts: 0 };
    store.women = { data: null, ts: 0 };
    store.kids = { data: null, ts: 0 };
}

async function fetchCollection(key, Model) {
    if (isFresh(store[key])) {
        return store[key].data;
    }
    await connectMongoDB();
    const docs = await Model.find().sort({ createdAt: -1 }).lean();
    const serialized = docs ? JSON.parse(JSON.stringify(docs)) : [];
    store[key] = { data: serialized, ts: Date.now() };
    return serialized;
}

export async function getMenProducts() {
    try {
        const dbProducts = await fetchCollection("men", MenProduct);
        return [...dbProducts, ...menFallback];
    } catch (error) {
        console.error("Error loading men products, showing JSON fallback:", error);
        return menFallback;
    }
}

export async function getWomenProducts() {
    try {
        const dbProducts = await fetchCollection("women", WomenProduct);
        return [...dbProducts, ...womenFallback];
    } catch (error) {
        console.error("Error loading women products, showing JSON fallback:", error);
        return womenFallback;
    }
}

export async function getKidsProducts() {
    try {
        const dbProducts = await fetchCollection("kids", KidProduct);
        return [...dbProducts, ...kidsFallback];
    } catch (error) {
        console.error("Error loading kids products, showing JSON fallback:", error);
        return kidsFallback;
    }
}

export async function getMainProducts() {
    try {
        return await fetchCollection("main", Product);
    } catch (error) {
        console.error("Error loading main products:", error);
        return [];
    }
}

export async function getAllProducts(fallbackProducts = []) {
    try {
        const [main, men, women, kids] = await Promise.all([
            fetchCollection("main", Product),
            fetchCollection("men", MenProduct),
            fetchCollection("women", WomenProduct),
            fetchCollection("kids", KidProduct),
        ]);
        return [...main, ...men, ...women, ...kids, ...fallbackProducts];
    } catch (error) {
        console.error("Error loading all products, showing fallback data:", error);
        return fallbackProducts;
    }
}
