import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or Register | PHAIR Lifestyle" },
      {
        name: "description",
        content: "Access your PHAIR Lifestyle account to shop, track orders and manage your wishlist.",
      },
    ],
  }),
  component: AuthPage,
});

type Mode = "login" | "register" | "forgot";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });
        if (error) throw error;
        toast.success("Welcome back");
        navigate({ to: "/account" });
      } else if (mode === "register") {
        const { error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: form.name },
          },
        });
        if (error) throw error;
        toast.success("Account created. Check your email to verify.");
        setMode("login");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(form.email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("Password reset email sent");
        setMode("login");
      }
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero opacity-[0.04]" />
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16">
        <Logo />
        <div className="mt-8 w-full rounded-3xl border border-border bg-card p-8 shadow-card">
          {mode !== "forgot" && (
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-secondary p-1">
              {(["login", "register"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-full py-2 text-sm font-semibold transition-all ${
                    mode === m ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground"
                  }`}
                >
                  {m === "login" ? "Sign in" : "Register"}
                </button>
              ))}
            </div>
          )}

          {mode === "forgot" && (
            <h2 className="mb-4 font-display text-2xl font-bold">Reset password</h2>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {mode === "register" && (
              <Field
                id="name"
                label="Full name"
                icon={User}
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
            )}
            <Field
              id="email"
              label="Email"
              icon={Mail}
              type="email"
              placeholder="you@email.com"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            {mode !== "forgot" && (
              <Field
                id="password"
                label="Password"
                icon={Lock}
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(v) => setForm({ ...form, password: v })}
              />
            )}

            {mode === "login" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <Button type="submit" variant="hero" className="w-full" size="lg" disabled={busy}>
              {busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}
            </Button>

            {mode === "forgot" && (
              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Back to sign in
              </button>
            )}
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
  value,
  onChange,
}: {
  id: string;
  label: string;
  icon: typeof Mail;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={id}
          type={type}
          required
          placeholder={placeholder}
          className="pl-9"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
