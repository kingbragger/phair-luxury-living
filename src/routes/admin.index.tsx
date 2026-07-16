import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package, Users, ShoppingBag, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const [stats, setStats] = useState({ products: 0, active: 0, customers: 0 });

  useEffect(() => {
    (async () => {
      const [{ count: products }, { count: active }, { count: customers }] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("products").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("profiles").select("*", { count: "exact", head: true }),
      ]);
      setStats({
        products: products ?? 0,
        active: active ?? 0,
        customers: customers ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "Total products", value: stats.products, icon: Package },
    { label: "Active products", value: stats.active, icon: TrendingUp },
    { label: "Customers", value: stats.customers, icon: Users },
    { label: "Orders", value: "Coming soon", icon: ShoppingBag },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold">Overview</h2>
      <p className="mt-1 text-sm text-muted-foreground">A snapshot of your store.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-background p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                <p className="font-display text-2xl font-bold">{c.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
