import { Link } from "@tanstack/react-router";
import { PackageOpen, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";

export function ProductRail({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
        >
          Shop all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative mt-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-soft">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <Skeleton className="mt-3 h-4 w-3/4 rounded" />
              <Skeleton className="mt-2 h-4 w-1/2 rounded" />
              <Skeleton className="mt-3 h-8 w-full rounded-lg" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 grid place-items-center rounded-2xl bg-gradient-to-t from-card via-card/80 to-transparent">
          <div className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              <PackageOpen className="h-7 w-7" />
            </div>
            <p className="mt-4 font-display text-lg font-bold">Products arriving soon</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              This collection is being curated. Explore departments while our shelves are being stocked.
            </p>
            <Button asChild variant="premium" className="mt-4">
              <Link to="/shop">Browse departments</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
