import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { ProductRail } from "@/components/home/ProductRail";
import { FlashDeals, CollectionBanners, PremiumBrands } from "@/components/home/Showcase";
import { Benefits } from "@/components/home/Benefits";
import { Testimonials } from "@/components/home/Testimonials";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FlashDeals />
      <ProductRail
        eyebrow="Trending Now"
        title="Trending products"
        description="The pieces our community is loving right now."
      />
      <CollectionBanners />
      <ProductRail
        eyebrow="Just In"
        title="New arrivals"
        description="Fresh drops across every department, added weekly."
      />
      <PremiumBrands />
      <ProductRail
        eyebrow="Most Loved"
        title="Best sellers"
        description="Tried, tested and adored — the favourites."
      />
      <Benefits />
      <Testimonials />
      <NewsletterCTA />
    </>
  );
}
