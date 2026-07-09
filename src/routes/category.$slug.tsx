import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, PackageOpen, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { categories, getCategoryGroupName } from "@/data/categories";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category — PHAIR Lifestyle" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    return {
      meta: [
        { title: `${category.name} — PHAIR Lifestyle` },
        { name: "description", content: `Shop ${category.name} at PHAIR Lifestyle. ${category.blurb}. Premium, authentic products.` },
        { property: "og:title", content: `${category.name} — PHAIR Lifestyle` },
        { property: "og:description", content: `Shop ${category.name} at PHAIR Lifestyle.` },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Category not found</h1>
      <p className="mt-2 text-muted-foreground">The department you're looking for doesn't exist.</p>
      <Button asChild variant="hero" className="mt-6">
        <Link to="/shop">Back to shop</Link>
      </Button>
    </div>
  ),
});

function CategoryPage() {
  const { category } = Route.useLoaderData();


  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/shop" className="hover:text-primary">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-foreground">{category.name}</span>
      </nav>

      <header className="mt-6 flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent/40 p-2 shadow-glow">
          <img src={category.image} alt={category.name} width={512} height={512} className="h-full w-full object-contain" />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">{getCategoryGroupName(category.group)}</p>
          <h1 className="truncate font-display text-3xl font-bold sm:text-4xl">{category.name}</h1>
        </div>
      </header>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row">
        <aside className="lg:w-64 lg:shrink-0">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <p className="flex items-center gap-2 font-semibold">
              <SlidersHorizontal className="h-4 w-4 text-primary" /> Filters
            </p>
            <div className="mt-4 space-y-4 text-sm">
              {["Price", "Brand", "Rating", "Availability"].map((f) => (
                <div key={f}>
                  <p className="font-medium">{f}</p>
                  <Skeleton className="mt-2 h-8 w-full rounded-lg" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Filters activate once products are added.</p>
          </div>
        </aside>

        <div className="relative flex-1">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-3 shadow-soft">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <Skeleton className="mt-3 h-4 w-3/4 rounded" />
                <Skeleton className="mt-2 h-4 w-1/2 rounded" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 grid place-items-center rounded-2xl bg-gradient-to-t from-background via-background/85 to-transparent">
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <PackageOpen className="h-8 w-8" />
              </div>
              <p className="mt-4 font-display text-xl font-bold">{category.name} is being stocked</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                We're curating premium {category.name.toLowerCase()}. Check back soon or explore other departments.
              </p>
              <Button asChild variant="hero" className="mt-5">
                <Link to="/shop">Explore other departments</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
