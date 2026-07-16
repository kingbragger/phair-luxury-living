import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  category: string | null;
  image_url: string | null;
  stock: number;
  sku: string | null;
  brand: string | null;
  is_active: boolean;
};

const empty: Omit<Product, "id"> = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  compare_at_price: null,
  category: "",
  image_url: "",
  stock: 0,
  sku: "",
  brand: "",
  is_active: true,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AdminProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState<Omit<Product, "id">>(empty);

  async function load() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setItems((data ?? []) as Product[]);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = items.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.category?.toLowerCase().includes(q.toLowerCase()) ||
      p.brand?.toLowerCase().includes(q.toLowerCase()),
  );

  async function save() {
    const payload = {
      ...draft,
      slug: draft.slug || slugify(draft.name),
      price: Number(draft.price) || 0,
      stock: Number(draft.stock) || 0,
      compare_at_price: draft.compare_at_price ? Number(draft.compare_at_price) : null,
    };
    if (!payload.name) return toast.error("Name required");
    if (editing) {
      const { error } = await supabase.from("products").update(payload).eq("id", editing.id);
      if (error) return toast.error(error.message);
      toast.success("Product updated");
    } else {
      const { error } = await supabase.from("products").insert(payload);
      if (error) return toast.error(error.message);
      toast.success("Product created");
    }
    setEditing(null);
    setCreating(false);
    setDraft(empty);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  async function toggleActive(p: Product) {
    const { error } = await supabase
      .from("products")
      .update({ is_active: !p.is_active })
      .eq("id", p.id);
    if (error) return toast.error(error.message);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold">Products</h2>
          <p className="text-sm text-muted-foreground">{items.length} total</p>
        </div>
        <Button
          variant="hero"
          onClick={() => {
            setDraft(empty);
            setEditing(null);
            setCreating(true);
          }}
        >
          <Plus className="mr-1 h-4 w-4" /> New product
        </Button>
      </div>

      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, category or brand"
          className="pl-9"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-left">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Active</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt=""
                        className="h-10 w-10 rounded-md object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-md bg-secondary" />
                    )}
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="p-3">{p.category ?? "—"}</td>
                <td className="p-3">R{Number(p.price).toFixed(2)}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">
                  <Switch checked={p.is_active} onCheckedChange={() => toggleActive(p)} />
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => {
                      setEditing(p);
                      setDraft(p);
                      setCreating(true);
                    }}
                    className="mr-2 rounded-md p-2 hover:bg-secondary"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(p.id)}
                    className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                  No products yet. Add one or import a CSV.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={creating} onOpenChange={(o) => (setCreating(o), !o && setEditing(null))}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit product" : "New product"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <F label="Name">
              <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </F>
            <F label="Slug (auto if blank)">
              <Input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} />
            </F>
            <F label="Price (ZAR)">
              <Input
                type="number"
                step="0.01"
                value={draft.price}
                onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
              />
            </F>
            <F label="Compare at (optional)">
              <Input
                type="number"
                step="0.01"
                value={draft.compare_at_price ?? ""}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    compare_at_price: e.target.value ? Number(e.target.value) : null,
                  })
                }
              />
            </F>
            <F label="Category slug">
              <Input
                value={draft.category ?? ""}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              />
            </F>
            <F label="Brand">
              <Input
                value={draft.brand ?? ""}
                onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
              />
            </F>
            <F label="SKU">
              <Input value={draft.sku ?? ""} onChange={(e) => setDraft({ ...draft, sku: e.target.value })} />
            </F>
            <F label="Stock">
              <Input
                type="number"
                value={draft.stock}
                onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
              />
            </F>
            <F label="Image URL" span>
              <Input
                value={draft.image_url ?? ""}
                onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
              />
            </F>
            <F label="Description" span>
              <textarea
                className="min-h-24 w-full rounded-md border border-input bg-background p-2 text-sm"
                value={draft.description ?? ""}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </F>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Switch
                checked={draft.is_active}
                onCheckedChange={(v) => setDraft({ ...draft, is_active: v })}
              />
              <Label>Active (visible on site)</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => (setCreating(false), setEditing(null))}>
              Cancel
            </Button>
            <Button variant="hero" onClick={save}>
              {editing ? "Save changes" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function F({ label, children, span }: { label: string; children: React.ReactNode; span?: boolean }) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <Label>{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
