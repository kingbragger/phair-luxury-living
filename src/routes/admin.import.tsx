import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Upload, FileText, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/import")({
  component: ImportCsv,
});

const REQUIRED = ["name"];
const HEADERS = [
  "name",
  "slug",
  "description",
  "price",
  "compare_at_price",
  "category",
  "image_url",
  "stock",
  "sku",
  "brand",
  "is_active",
];

const SAMPLE = `name,slug,description,price,compare_at_price,category,image_url,stock,sku,brand,is_active
7pcs Makeup Kit,7pcs-makeup-kit,All in one makeup kit with brushes,299.00,499.00,makeup,https://img.kwcdn.com/product/fancy/967f1a77-0cca-4883-8337-3f0fa1ddcbb1.jpg,25,MK-7PCS,Phair,true
Wireless Earbuds Pro,wireless-earbuds-pro,Noise cancelling earbuds,899.00,1299.00,audio,https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800,50,EB-PRO,Phair,true
`;

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Simple CSV parser handling quoted fields
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let cur: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else field += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === ",") {
        cur.push(field);
        field = "";
      } else if (c === "\n") {
        cur.push(field);
        rows.push(cur);
        cur = [];
        field = "";
      } else if (c === "\r") {
        // skip
      } else field += c;
    }
  }
  if (field || cur.length) {
    cur.push(field);
    rows.push(cur);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

function ImportCsv() {
  const [rows, setRows] = useState<any[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: number; fail: number } | null>(null);

  function downloadSample() {
    const blob = new Blob([SAMPLE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "phair-products-sample.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onFile(file: File) {
    setResult(null);
    const text = await file.text();
    const parsed = parseCsv(text);
    if (parsed.length < 2) {
      setErrors(["CSV is empty or missing rows"]);
      return;
    }
    const header = parsed[0].map((h) => h.trim().toLowerCase());
    const missing = REQUIRED.filter((r) => !header.includes(r));
    if (missing.length) {
      setErrors([`Missing required columns: ${missing.join(", ")}`]);
      setRows([]);
      return;
    }
    const errs: string[] = [];
    const out: any[] = [];
    for (let i = 1; i < parsed.length; i++) {
      const row = parsed[i];
      const obj: any = {};
      header.forEach((h, idx) => (obj[h] = row[idx]?.trim() ?? ""));
      if (!obj.name) {
        errs.push(`Row ${i + 1}: missing name`);
        continue;
      }
      out.push({
        name: obj.name,
        slug: obj.slug || slugify(obj.name),
        description: obj.description || null,
        price: obj.price ? Number(obj.price) : 0,
        compare_at_price: obj.compare_at_price ? Number(obj.compare_at_price) : null,
        category: obj.category || null,
        image_url: obj.image_url || null,
        stock: obj.stock ? parseInt(obj.stock, 10) : 0,
        sku: obj.sku || null,
        brand: obj.brand || null,
        is_active: obj.is_active ? /^(true|1|yes)$/i.test(obj.is_active) : true,
      });
    }
    setRows(out);
    setErrors(errs);
  }

  async function importAll() {
    if (!rows.length) return;
    setBusy(true);
    let ok = 0;
    let fail = 0;
    // upsert in chunks of 100 by slug
    for (let i = 0; i < rows.length; i += 100) {
      const chunk = rows.slice(i, i + 100);
      const { error, count } = await supabase
        .from("products")
        .upsert(chunk, { onConflict: "slug", count: "exact" });
      if (error) {
        fail += chunk.length;
        toast.error(`Chunk failed: ${error.message}`);
      } else {
        ok += count ?? chunk.length;
      }
    }
    setBusy(false);
    setResult({ ok, fail });
    if (ok) toast.success(`Imported ${ok} products`);
  }

  return (
    <div>
      <h2 className="font-display text-2xl font-bold">Import products from CSV</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Upload a CSV with these columns. Rows with matching <code>slug</code> are updated; new ones are
        created.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="outline" onClick={downloadSample}>
          <Download className="mr-1 h-4 w-4" /> Download sample CSV
        </Button>
        <div className="text-xs text-muted-foreground">
          Columns: {HEADERS.join(", ")}
        </div>
      </div>

      <label className="mt-6 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-background/50 p-10 hover:bg-secondary/30">
        <Upload className="h-8 w-8 text-primary" />
        <span className="font-semibold">Click to upload CSV</span>
        <span className="text-xs text-muted-foreground">or drag & drop</span>
        <input
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
      </label>

      {errors.length > 0 && (
        <div className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <p className="mb-2 flex items-center gap-2 font-semibold text-destructive">
            <AlertCircle className="h-4 w-4" /> {errors.length} problem(s)
          </p>
          <ul className="list-disc pl-5">
            {errors.slice(0, 20).map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {rows.length > 0 && (
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">
              <FileText className="mr-1 inline h-4 w-4" />
              {rows.length} row(s) ready to import
            </p>
            <Button variant="hero" onClick={importAll} disabled={busy}>
              {busy ? "Importing…" : `Import ${rows.length} products`}
            </Button>
          </div>
          <div className="max-h-96 overflow-auto rounded-xl border border-border">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-secondary text-left">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Slug</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Stock</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 100).map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="p-2">{r.name}</td>
                    <td className="p-2 text-muted-foreground">{r.slug}</td>
                    <td className="p-2">R{r.price}</td>
                    <td className="p-2">{r.category ?? "—"}</td>
                    <td className="p-2">{r.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length > 100 && (
              <p className="p-2 text-center text-xs text-muted-foreground">
                Showing 100 of {rows.length}
              </p>
            )}
          </div>
        </div>
      )}

      {result && (
        <div className="mt-4 rounded-xl border border-border bg-secondary/40 p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Imported {result.ok}, failed {result.fail}
          </p>
        </div>
      )}
    </div>
  );
}
