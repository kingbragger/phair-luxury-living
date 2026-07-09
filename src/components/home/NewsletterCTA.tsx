import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 text-center shadow-glow sm:p-14">
        <div className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-xl">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl glass">
            <Mail className="h-6 w-6 text-primary-foreground" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
            Join the PHAIR inner circle
          </h2>
          <p className="mt-3 text-primary-foreground/85">
            Be first to know about new arrivals, exclusive drops and flash deals. No spam — just the good stuff.
          </p>
          <form
            className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <Input
              type="email"
              required
              placeholder="Enter your email"
              aria-label="Email address"
              className="h-12 border-white/30 bg-white/15 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button type="submit" size="lg" className="h-12 bg-ink text-primary-foreground hover:bg-ink/90">
              Subscribe <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
          <p className="mt-3 text-xs text-primary-foreground/70">
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
