import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredCategories, categoryGroups, categories } from "@/data/categories";

export function FeaturedCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Featured Categories"
          title="Shop the departments everyone loves"
          description="From glow-up beauty to flagship tech — jump straight into our most-loved collections."
        />
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
        >
          View all departments <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {featuredCategories.map((c, i) => (
          <Link
            key={c.slug}
            to="/category/$slug"
            params={{ slug: c.slug }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-primary opacity-10 transition-transform duration-500 group-hover:scale-150" />
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/40 p-2 shadow-glow">
              <img src={c.image} alt={c.name} loading="lazy" width={512} height={512} className="h-full w-full object-contain" />
            </div>

            <h3 className="mt-5 font-display text-lg font-bold">{c.name}</h3>
            <p className="text-sm text-muted-foreground">{c.blurb}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-16">
        <SectionHeading eyebrow="Shop by Department" title="Everything under one premium roof" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {categoryGroups.map((g) => (
            <div key={g.slug} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="font-display text-base font-bold text-primary">{g.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {categories
                  .filter((c) => c.group === g.slug)
                  .slice(0, 6)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        to="/category/$slug"
                        params={{ slug: c.slug }}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
