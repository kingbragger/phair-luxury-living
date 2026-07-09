import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or Register — PHAIR Lifestyle" },
      { name: "description", content: "Access your PHAIR Lifestyle account to shop, track orders and manage your wishlist." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero opacity-[0.04]" />
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16">
        <Logo />
        <div className="mt-8 w-full rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-secondary p-1">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full py-2 text-sm font-semibold transition-all ${
                  mode === m ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground"
                }`}
              >
                {m === "login" ? "Sign in" : "Register"}
              </button>
            ))}
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.info("Accounts activate once Lovable Cloud is connected.");
            }}
          >
            {mode === "register" && (
              <Field id="name" label="Full name" icon={User} type="text" placeholder="Jane Doe" />
            )}
            <Field id="email" label="Email" icon={Mail} type="email" placeholder="you@email.com" />
            <Field id="password" label="Password" icon={Lock} type="password" placeholder="••••••••" />

            {mode === "login" && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-medium text-primary hover:underline">
                  Forgot password?
                </button>
              </div>
            )}

            <Button type="submit" variant="hero" className="w-full" size="lg">
              {mode === "login" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Secured with encrypted authentication
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          By continuing you agree to our{" "}
          <Link to="/legal/$slug" params={{ slug: "terms-and-conditions" }} className="text-primary hover:underline">
            Terms
          </Link>{" "}
          &amp;{" "}
          <Link to="/legal/$slug" params={{ slug: "privacy-policy" }} className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  type,
  placeholder,
}: {
  id: string;
  label: string;
  icon: typeof Mail;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input id={id} type={type} required placeholder={placeholder} className="pl-9" />
      </div>
    </div>
  );
}
