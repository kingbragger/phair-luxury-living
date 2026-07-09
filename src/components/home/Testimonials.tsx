import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

export function Testimonials() {
  return (
    <section className="border-y border-border bg-secondary/40 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Real reviews, coming soon"
          align="center"
          className="mx-auto"
        />
        <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-border bg-card p-10 shadow-soft">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
            <Quote className="h-6 w-6" />
          </div>
          <div className="mt-4 flex justify-center gap-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current opacity-30" />
            ))}
          </div>
          <p className="mt-4 text-muted-foreground">
            We believe in real, verified feedback. Genuine customer reviews will appear here as our community grows —
            no fake numbers, ever.
          </p>
        </div>
      </div>
    </section>
  );
}
