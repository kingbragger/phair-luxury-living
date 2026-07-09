import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { featuredCategories } from "@/data/categories";
import heroBg from "@/assets/hero-bg.jpg";

const floatingCards = featuredCategories.slice(0, 4);

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-primary-glow/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-24">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground animate-fade-up">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            The premium lifestyle destination
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-primary-foreground animate-fade-up sm:text-6xl lg:text-7xl">
            Beauty, Tech &amp; <span className="text-gradient">Lifestyle</span>, elevated.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75 animate-fade-up">
            Discover a curated world of makeup, skincare, perfumes, jewellery, smartphones, laptops, consoles and
            home essentials — all in one beautifully crafted store built for people who love the very best.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up">
            <Button asChild variant="hero" size="xl">
              <Link to="/shop">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/shop">Explore Categories</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70">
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
                className={`group glass rounded-3xl p-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-glow ${
                  i % 2 === 0 ? "animate-float" : "animate-float-slow"
                } ${i === 1 ? "mt-10" : ""} ${i === 2 ? "-mt-6" : ""}`}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <c.icon className="h-6 w-6" />
                </div>
                <p className="mt-4 font-display text-lg font-bold text-primary-foreground">{c.name}</p>
                <p className="text-sm text-primary-foreground/60">{c.blurb}</p>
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
