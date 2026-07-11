import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  User,
  MapPin,
  Heart,
  Package,
  Bell,
  Settings,
  Shield,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account | PHAIR Lifestyle" },
      { name: "description", content: "Manage your PHAIR Lifestyle profile, orders, wishlist, addresses and settings." },
    ],
  }),
  component: AccountPage,
});

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Order history", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "privacy", label: "Privacy", icon: Shield },
] as const;

function AccountPage() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("profile");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl bg-gradient-hero p-8 shadow-card">
        <h1 className="font-display text-3xl font-bold text-primary-foreground">My account</h1>
        <p className="mt-1 text-primary-foreground/70">Sign in to unlock your personal PHAIR Lifestyle dashboard.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-2 shadow-soft">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                active === t.id ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-foreground/80 hover:bg-secondary"
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>

        <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <div className="grid min-h-72 place-items-center text-center">
            <div>
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <LogIn className="h-8 w-8" />
              </div>
              <p className="mt-4 font-display text-xl font-bold">
                Sign in to view your {tabs.find((t) => t.id === active)?.label.toLowerCase()}
              </p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                Your profile, orders, wishlist and settings will live here once your account is active.
              </p>
              <Button asChild variant="hero" className="mt-5">
                <Link to="/auth">Sign in or register</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
