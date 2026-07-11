import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Youtube, Mail, ShieldCheck, Truck, RotateCcw, Headset } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { legalPages } from "@/data/legal";

const shopLinks = [
  { label: "Shop All", to: "/shop" as const },
  { label: "New Arrivals", to: "/shop" as const },
  { label: "Best Sellers", to: "/shop" as const },
  { label: "Flash Deals", to: "/shop" as const },
];

const companyLinks = [
  { label: "About Us", slug: "about" },
  { label: "Contact", slug: "contact" },
  { label: "Careers", slug: "careers" },
  { label: "FAQ", slug: "faq" },
];

const trust = [
  { icon: Truck, title: "Fast Delivery", sub: "Tracked nationwide" },
  { icon: ShieldCheck, title: "Secure Payments", sub: "Encrypted checkout" },
  { icon: RotateCcw, title: "Easy Returns", sub: "Hassle-free policy" },
  { icon: Headset, title: "24/7 Support", sub: "Here to help" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:grid-cols-4">
        {trust.map((t) => (
          <div key={t.title} className="flex items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
              <t.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{t.title}</p>
              <p className="truncate text-xs text-muted-foreground">{t.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-14 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              PHAIR Lifestyle is your premium destination for beauty, fashion, technology, gaming and lifestyle,
              curated for people who love the finer things.
            </p>
            <form
              className="mt-6 flex max-w-sm gap-2"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter signup"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="email" required placeholder="Your email" className="pl-9" aria-label="Email address" />
              </div>
              <Button type="submit" variant="hero">
                Subscribe
              </Button>
            </form>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-muted-foreground transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((l) => (
                <li key={l.slug}>
                  <Link
                    to="/legal/$slug"
                    params={{ slug: l.slug }}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">Legal &amp; Policies</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {legalPages
                .filter((p) => !["about", "contact", "faq", "careers"].includes(p.slug))
                .map((l) => (
                  <li key={l.slug}>
                    <Link
                      to="/legal/$slug"
                      params={{ slug: l.slug }}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} PHAIR Lifestyle, a store by Kasidash and Buildforge (Pty) Ltd. All rights reserved.</p>
          <p>Reg No. 2026/362826/07. Email unity@kasidash.co.za. POPIA &amp; CPA compliant.</p>

        </div>
      </div>
    </footer>
  );
}
