import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import techImg from "@/assets/cat/laptops.png";
import beautyImg from "@/assets/cat/makeup.png";
import gamingImg from "@/assets/cat/playstation.png";
import lifestyleImg from "@/assets/cat/smart-home.png";

const collections = [
  {
    title: "Featured Technology",
    copy: "Flagship smartphones, laptops and cameras engineered for those who demand more.",
    image: techImg,
    to: "/shop",
  },
  {
    title: "Beauty Collection",
    copy: "Makeup, skincare and perfumes curated for a radiant, confident you.",
    image: beautyImg,
    to: "/shop",
  },
  {
    title: "Gaming Collection",
    copy: "Consoles, gaming PCs, controllers and headsets for the ultimate setup.",
    image: gamingImg,
    to: "/shop",
  },
  {
    title: "Lifestyle Essentials",
    copy: "Smart home, kitchen and audio gadgets that make every day effortless.",
    image: lifestyleImg,
    to: "/shop",
  },
] as const;


export function FlashDeals() {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-8 shadow-card sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/30 blur-[90px]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,oklch(1_0_0/0.06)_50%,transparent_60%)] bg-[length:200%_100%] [animation:shimmer_3s_linear_infinite]" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
              <Zap className="h-3.5 w-3.5 text-primary" /> Flash Deals
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Premium finds, unbeatable prices
            </h2>
            <p className="mt-3 text-primary-foreground/70">
              Our first wave of exclusive flash deals is on the way. Sign up and be first to shop limited drops.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-2xl glass px-5 py-4 text-primary-foreground">
              <Timer className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-widest text-primary-foreground/60">Launching</p>
                <p className="font-display text-lg font-bold">Soon</p>
              </div>
            </div>
            <Button asChild variant="hero" size="lg">
              <Link to="/shop">
                Notify me <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CollectionBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        eyebrow="Trending Collections"
        title="Curated worlds to explore"
        description="Four premium universes, endless possibilities. Dive into the collection that speaks to you."
        align="center"
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {collections.map((c) => (
          <Link
            key={c.title}
            to={c.to}
            className="group relative flex min-h-52 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12]" />
            <img src={c.image} alt={c.title} loading="lazy" width={512} height={512} className="absolute right-4 top-4 h-24 w-24 object-contain opacity-80 transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
              <h3 className="font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">{c.copy}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Explore collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const brandLetters = ["A", "V", "L", "N", "M", "K", "S", "P", "R", "D", "T", "E"];

export function PremiumBrands() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Premium Brands"
          title="In good company"
          description="We partner with premium global brands. Featured partners will appear here as our catalogue grows."
          align="center"
        />
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {brandLetters.map((l, i) => (
            <div
              key={i}
              className="grid h-20 place-items-center rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <span className="font-display text-2xl font-bold text-muted-foreground/70">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
