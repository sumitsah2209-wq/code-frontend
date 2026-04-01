import CategorySection from "@/components/landing/category/category-section";
import FeaturedProductSection from "@/components/landing/featured-product/featured-product-section";
import Hero from "@/components/landing/hero";
import NewArrivals from "@/components/landing/new-arrivals/new-arrival-section";
import Footer from "@/components/ui/footer/footer";
import Nav from "@/components/ui/header/nav";

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* hero */}
      <Hero />
      <div className="flex flex-col gap-20 mt-10">
        {/* category */}
        <CategorySection />
        {/* featured */}
        <FeaturedProductSection />
        {/* new arrivals */}
        <NewArrivals />
      </div>

    </main>
  );
}
