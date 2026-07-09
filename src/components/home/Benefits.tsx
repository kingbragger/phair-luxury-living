import { Truck, ShieldCheck, RotateCcw, Headset, CreditCard, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const benefits = [
  { icon: Truck, title: "Fast, tracked delivery", copy: "Reliable nationwide shipping with real-time tracking on every order." },
  { icon: ShieldCheck, title: "Secure by design", copy: "Encrypted checkout and protected accounts keep your data safe." },
  { icon: RotateCcw, title: "Easy returns", copy: "Changed your mind? Our returns and exchange process is effortless." },
  { icon: CreditCard, title: "Flexible payments", copy: "Built to support Ozow, PayFast, Peach, Paystack and Stripe." },
  { icon: BadgeCheck, title: "100% authentic", copy: "Every product is genuine and sourced from trusted suppliers." },
  { icon: Headset, title: "Support that cares", copy: "A friendly team ready to help you, whenever you need it." },
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        eyebrow="Customer Benefits"
        title="Why shoppers choose PHAIR Lifestyle"
        description="A premium experience, end to end — from browsing to unboxing."
        align="center"
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="group rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-primary transition-colors duration-500 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
              <b.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold">{b.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{b.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
