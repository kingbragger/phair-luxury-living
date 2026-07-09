import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLegalPage } from "@/data/legal";

const LAST_UPDATED = new Date().toLocaleDateString("en-ZA", {
  year: "numeric",
  month: "long",
  day: "numeric",
});


export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => {
    const page = getLegalPage(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Page — PHAIR Lifestyle" }, { name: "robots", content: "noindex" }] };
    }
    const { page } = loaderData;
    return {
      meta: [
        { title: `${page.title} — PHAIR Lifestyle` },
        { name: "description", content: page.intro },
        { property: "og:title", content: `${page.title} — PHAIR Lifestyle` },
        { property: "og:description", content: page.intro },
      ],
    };
  },
  component: LegalPageView,
  notFoundComponent: () => (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <Button asChild variant="hero" className="mt-6">
        <Link to="/">Back home</Link>
      </Button>
    </div>
  ),
});

function LegalPageView() {
  const { page } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-foreground">{page.title}</span>
      </nav>

      <header className="mt-6 border-b border-border pb-8">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Legal &amp; Info</span>
        <h1 className="mt-3 font-display text-4xl font-bold">{page.title}</h1>
        <p className="mt-3 text-muted-foreground">{page.intro}</p>
        <p className="mt-4 text-xs text-muted-foreground">Last updated: {LAST_UPDATED}</p>
      </header>

      <article className="mt-8 space-y-8">
        {page.sections.map((s: { heading: string; body: string[] }) => (
          <section key={s.heading}>
            <h2 className="font-display text-xl font-bold">{s.heading}</h2>
            {s.body.map((p: string, i: number) => (
              <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>

      <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6">
        <p className="text-sm font-semibold">Need help?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Our team is happy to answer any questions about this page.
        </p>
        <Button asChild variant="premium" className="mt-4">
          <Link to="/legal/$slug" params={{ slug: "contact" }}>
            Contact us
          </Link>
        </Button>
      </div>
    </div>
  );
}
