import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { featuredCategories } from "@/data/categories";
import heroBg from "@/assets/hero-bg.jpg";

const floatingCards = featuredCategories.slice(0, 4);

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-foreground via-background to-primary/5">
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/70 via-primary-foreground/30 to-primary/5" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-primary-glow/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-24">
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-foreground animate-fade-up sm:text-6xl lg:text-7xl">
            Beauty, Tech &amp; <span className="text-gradient">Lifestyle</span>, elevated.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75 animate-fade-up">
            Discover a curated world of makeup, skincare, perfumes, jewellery, smartphones, laptops, consoles and
            home essentials — all in one beautifully crafted store built for people who love the very best.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up">
            <Button asChild variant="hero" size="xl">
              <Link to="/shop">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="premium" size="xl">
              <Link to="/shop">Explore Categories</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-foreground/70">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> Secure checkout
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" /> Curated premium brands
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> 25+ departments
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="grid grid-cols-2 gap-4">
            {floatingCards.map((c, i) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className={`group rounded-3xl border border-border/50 bg-card/80 p-5 shadow-card backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-glow ${
                  i % 2 === 0 ? "animate-float" : "animate-float-slow"
                } ${i === 1 ? "mt-10" : ""} ${i === 2 ? "-mt-6" : ""}`}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 p-1.5">
                  <img src={c.image} alt={c.name} loading="lazy" width={512} height={512} className="h-full w-full object-contain" />
                </div>

                <p className="mt-4 font-display text-lg font-bold text-foreground">{c.name}</p>
                <p className="text-sm text-foreground/60">{c.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Discover <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
