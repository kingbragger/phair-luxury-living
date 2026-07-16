
## What we're building

1. **Lovable Cloud** enabled to power auth, database, and file storage.
2. **Customer auth**: email/password sign up, sign in, forgot password + `/reset-password` page. Stores full name on the profile.
3. **Admin role**: a separate `user_roles` table + `has_role()` security-definer function (no roles on profile — prevents privilege escalation). You'll tell me which email should be admin and I'll grant it after signup.
4. **Products table** with RLS: public can read active products, only admins can insert/update/delete.
5. **CSV import** on the admin dashboard: upload a CSV of products, parse it in the browser, preview rows, then bulk insert. Errors per row are shown.
6. **Admin dashboard** at `/admin` (gated by admin role): tabs for Products (list, edit inline, delete, toggle active), Import CSV, Customers (view list), Orders placeholder.
7. **Wire products into the shop**: the shop/category pages start reading real products from the DB (falling back to empty state if none). Categories stay as-is.

## CSV format (default)

Columns (header row required):

```
name,slug,description,price,compare_at_price,category,image_url,stock,sku,brand,is_active
```

- `price` in ZAR, numeric. `compare_at_price` optional (for "was" pricing).
- `category` = category slug from your existing list (e.g. `makeup`, `smartphones`, `weaves`, `personalized-gifts`).
- `stock` integer, `is_active` = `true`/`false`.
- `slug` unique; if blank we auto-generate from name.

A downloadable sample CSV will be linked from the import screen.

## Technical bits

- Route gate `src/routes/_authenticated/route.tsx` (managed) for signed-in customers.
- New pathless layout `src/routes/_authenticated/_admin.tsx` that calls `has_role(auth.uid(), 'admin')` and redirects non-admins.
- New routes: `/auth` (already exists — extended with signup + forgot password), `/reset-password`, `/admin`, `/admin/products`, `/admin/import`, `/admin/customers`.
- Server fns for product create/update/delete/bulk-insert using `requireSupabaseAuth` + admin-role check.
- Header shows "Sign out" / "Admin" links reactively when signed in.

## After the migration runs

You'll need to:
1. Sign up once with the email you want as admin.
2. Tell me that email — I'll run one SQL insert to grant the `admin` role.
