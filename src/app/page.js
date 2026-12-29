import HeroBanner from "./components/HeroBanner";
import ShopByCategory from "./components/ShopByCategory";

export default function Home() {
    return (
        <main className="pt-28 md:pt-20 bg-white min-h-screen">
            <h1 className="sr-only">Shopping Zone — Fashion & Lifestyle Store</h1>
            <HeroBanner />
            <ShopByCategory />
        </main>
    );
}
