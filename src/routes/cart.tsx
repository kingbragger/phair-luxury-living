import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, ArrowRight, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart | PHAIR Lifestyle" },
      { name: "description", content: "Review the items in your PHAIR Lifestyle shopping cart and check out securely." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Your cart</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid min-h-80 place-items-center rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
          <div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <p className="mt-4 font-display text-xl font-bold">Your cart is empty</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              Add premium finds to your cart and they'll appear here, synced to your account automatically.
            </p>
            <Button asChild variant="hero" className="mt-5">
              <Link to="/shop">
                Start shopping <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <aside className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold">Order summary</h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            {[
              ["Subtotal", "R0.00"],
              ["Shipping", "Calculated at checkout"],
              ["VAT (15%)", "R0.00"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-muted-foreground">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-foreground">
              <dt>Total</dt>
              <dd>R0.00</dd>
            </div>
          </dl>

          <div className="mt-5">
            <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Tag className="h-3.5 w-3.5" /> Discount code
            </label>
            <div className="mt-1.5 flex gap-2">
              <Input placeholder="Enter code" aria-label="Discount code" />
              <Button variant="outline">Apply</Button>
            </div>
          </div>

          <Button variant="hero" size="lg" className="mt-5 w-full" disabled>
            Checkout
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Ozow, PayFast, Peach, Paystack and Stripe ready
          </p>
        </aside>
      </div>
    </div>
  );
}
