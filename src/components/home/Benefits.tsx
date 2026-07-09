import { SectionHeading } from "@/components/SectionHeading";
import deliveryImg from "@/assets/benefit/delivery.png";
import secureImg from "@/assets/benefit/secure.png";
import returnsImg from "@/assets/benefit/returns.png";
import paymentsImg from "@/assets/benefit/payments.png";
import authenticImg from "@/assets/benefit/authentic.png";
import supportImg from "@/assets/benefit/support.png";

const benefits = [
  { image: deliveryImg, title: "Fast, tracked delivery", copy: "Reliable nationwide shipping with real-time tracking on every order." },
  { image: secureImg, title: "Secure by design", copy: "Encrypted checkout and protected accounts keep your data safe." },
  { image: returnsImg, title: "Easy returns", copy: "Changed your mind? Our returns and exchange process is effortless." },
  { image: paymentsImg, title: "Flexible payments", copy: "Built to support Ozow, PayFast, Peach, Paystack and Stripe." },
  { image: authenticImg, title: "100% authentic", copy: "Every product is genuine and sourced from trusted suppliers." },
  { image: supportImg, title: "Support that cares", copy: "A friendly team ready to help you, whenever you need it." },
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
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/40 p-2 transition-transform duration-500 group-hover:scale-105">
              <img src={b.image} alt={b.title} loading="lazy" width={512} height={512} className="h-full w-full object-contain" />
            </div>

            <h3 className="mt-5 font-display text-lg font-bold">{b.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{b.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
