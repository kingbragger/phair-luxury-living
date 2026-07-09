import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { categoryGroups, categories } from "@/data/categories";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Departments — PHAIR Lifestyle" },
      {
        name: "description",
        content:
          "Browse every PHAIR Lifestyle department — beauty, fashion, technology, gaming and lifestyle. Curated premium products in one place.",
      },
      { property: "og:title", content: "Shop All Departments — PHAIR Lifestyle" },
      { property: "og:description", content: "Explore beauty, tech, gaming and lifestyle at PHAIR Lifestyle." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="rounded-3xl bg-gradient-hero p-8 text-center shadow-card sm:p-12">
        <h1 className="font-display text-4xl font-bold text-primary-foreground sm:text-5xl">Shop everything</h1>
        <p className="mx-auto mt-3 max-w-xl text-primary-foreground/75">
          25+ premium departments across beauty, fashion, technology, gaming and lifestyle.
        </p>
        <div className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-full glass p-1.5">
          <Search className="ml-3 h-5 w-5 text-primary-foreground/70" />
          <Input
            placeholder="Search products & categories..."
            aria-label="Search"
            className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-0"
          />
          <Button variant="hero" className="rounded-full">
            Search
          </Button>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Browse by department</p>
        <Button variant="outline" size="sm" className="gap-2">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </Button>
      </div>

      {categoryGroups.map((g) => (
        <section key={g.slug} className="mt-10">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-bold">{g.name}</h2>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories
              .filter((c) => c.group === g.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{c.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{c.blurb}</p>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
