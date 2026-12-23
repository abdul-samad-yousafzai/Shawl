import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { matchesAdminProductSearch } from "@/lib/admin-product-search";
import { formatPKR, resolveImage, slugify } from "@/lib/products";
import { useSettings } from "@/lib/settings";
import { btn, btnOutline } from "@/components/site";

export const Route = createFileRoute("/_authenticated/admin/products")({
  staticData: { sitemap: false },
  component: Products,
});

type Row = {
  id?: string;
  product_code?: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  sale_price: number | null;
  image: string;
  tags: string[];
  sizes: string[];
  colors: string[];
  description: string;
  stock: number;
  active: boolean;
};
const blank: Row = {
  slug: "",
  name: "",
  category: "women",
  price: 0,
  sale_price: null,
  image: "",
  tags: [],
  sizes: ["S", "M", "L"],
  colors: [],
  description: "",
  stock: 10,
  active: true,
};
const input = "w-full border bg-background px-3 py-2 text-sm";

function Products() {
  const qc = useQueryClient();
  const categories = useSettings().categories;
  const [edit, setEdit] = useState<Row | null>(null);
  const [search, setSearch] = useState("");
  const { data = [] } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: async () =>
      (await supabase.from("products").select("*").order("created_at", { ascending: false }))
        .data ?? [],
  });
  const filteredProducts = data.filter((product) => matchesAdminProductSearch(product, search));
  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin"] });
    qc.invalidateQueries({ queryKey: ["products"] });
  };

  async function remove(id: string) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return void toast.error(error.message);
    refresh();
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-4xl">Products</h1>
        <button
          onClick={() => {
            const category = categories.find((item) => item.enabled);
            if (!category) return void toast.error("Enable a category before adding products.");
            setEdit({ ...blank, category: category.id });
          }}
          className={btn}
        >
          Add product
        </button>
      </div>
      <label className="mt-6 block text-xs">
        Search products
        <input
          type="search"
          className={`${input} mt-1`}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, product code, or SKU"
        />
      </label>
      {edit && (
        <Editor
          row={edit}
          onClose={() => setEdit(null)}
          onSaved={() => {
            setEdit(null);
            refresh();
          }}
        />
      )}
      <div className="mt-4 divide-y border bg-card">
        {filteredProducts.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">
            {search.trim() ? "No products match your search." : "No products yet."}
          </p>
        ) : (
          filteredProducts.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 p-3 text-sm"
            >
              <img src={resolveImage(p.image)} alt="" className="h-16 w-12 bg-muted object-cover" />
              <div className="min-w-0">
                <p className="truncate">
                  {p.name}{" "}
                  {!p.active && <span className="text-xs text-muted-foreground">(hidden)</span>}
                </p>
                <p className="text-xs text-muted-foreground">
                  {p.product_code} · {p.category} · {formatPKR(p.sale_price ?? p.price)} · stock{" "}
                  {p.stock}
                </p>
              </div>
              <div className="flex gap-3 text-xs">
                <button onClick={() => setEdit(p)} className="underline">
                  Edit
                </button>
                <button onClick={() => remove(p.id)} className="text-destructive">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Editor({ row, onClose, onSaved }: { row: Row; onClose: () => void; onSaved: () => void }) {
  const configuredCategories = useSettings().categories;
  const categories = configuredCategories.some((category) => category.id === row.category)
    ? configuredCategories
    : [
        ...configuredCategories,
        {
          id: row.category,
          label: row.category,
          enabled: false,
          position: configuredCategories.length,
        },
      ];
  const [r, setR] = useState<Row>(row);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof Row>(k: K, v: Row[K]) => setR((x) => ({ ...x, [k]: v }));

  async function upload(file: File) {
    setBusy(true);
    const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "")}`;
    const up = await supabase.storage.from("products").upload(path, file);
    if (up.error) {
      setBusy(false);
      return void toast.error(up.error.message);
    }
    const signed = await supabase.storage
      .from("products")
      .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setBusy(false);
    if (signed.error) return void toast.error(signed.error.message);
    set("image", signed.data.signedUrl);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!r.image) return void toast.error("Please add a photo");
    setBusy(true);
    const payload = { ...r, slug: r.slug || slugify(r.name) };
    const { error } = r.id
      ? await supabase.from("products").update(payload).eq("id", r.id)
      : await supabase.from("products").insert(payload);
    setBusy(false);
    if (error)
      return void toast.error(
        error.message.includes("duplicate")
          ? "Another product already uses this web address"
          : error.message,
      );
    toast.success("Product saved");
    onSaved();
  }

  return (
    <form onSubmit={save} className="mt-6 grid gap-4 border bg-card p-5 md:grid-cols-[160px_1fr]">
      <div>
        {r.image ? (
          <img
            src={resolveImage(r.image)}
            alt=""
            className="aspect-[3/4] w-full bg-muted object-cover"
          />
        ) : (
          <div className="grid aspect-[3/4] place-items-center bg-muted text-xs text-muted-foreground">
            No photo
          </div>
        )}
        <label className="mt-2 block cursor-pointer text-center text-xs underline">
          {busy ? "Uploading…" : "Upload photo"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs sm:col-span-2">
          Name
          <input
            required
            className={input}
            value={r.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </label>
        <label className="text-xs sm:col-span-2">
          Product code
          <input
            className={input}
            value={r.product_code ?? "Generated automatically when saved"}
            disabled
            readOnly
          />
        </label>
        <label className="text-xs">
          Web address
          <input
            className={input}
            placeholder={slugify(r.name)}
            value={r.slug}
            onChange={(e) => set("slug", slugify(e.target.value))}
          />
        </label>
        <label className="text-xs">
          Category
          <select
            className={input}
            value={r.category}
            onChange={(e) => set("category", e.target.value)}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
                {category.enabled ? "" : " (disabled)"}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          Price (Rs.)
          <input
            required
            type="number"
            min={0}
            className={input}
            value={r.price}
            onChange={(e) => set("price", Number(e.target.value))}
          />
        </label>
        <label className="text-xs">
          Sale price (optional)
          <input
            type="number"
            min={0}
            className={input}
            value={r.sale_price ?? ""}
            onChange={(e) => set("sale_price", e.target.value ? Number(e.target.value) : null)}
          />
        </label>
        <label className="text-xs">
          Sizes (comma separated)
          <input
            className={input}
            value={r.sizes.join(", ")}
            onChange={(e) =>
              set(
                "sizes",
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              )
            }
          />
        </label>
        <label className="text-xs">
          Colors (comma separated; optional)
          <input
            className={input}
            value={r.colors.join(", ")}
            onChange={(e) =>
              set("colors", [
                ...new Set(
                  e.target.value
                    .split(",")
                    .map((color) => color.trim())
                    .filter(Boolean),
                ),
              ])
            }
          />
        </label>
        <label className="text-xs">
          Stock
          <input
            type="number"
            min={0}
            className={input}
            value={r.stock}
            onChange={(e) => set("stock", Number(e.target.value))}
          />
        </label>
        <label className="text-xs sm:col-span-2">
          Description
          <textarea
            rows={3}
            className={input}
            value={r.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-5 text-sm sm:col-span-2">
          {(
            [
              ["new", "New arrival"],
              ["best", "Best seller"],
            ] as const
          ).map(([t, l]) => (
            <label key={t} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={r.tags.includes(t)}
                onChange={(e) =>
                  set("tags", e.target.checked ? [...r.tags, t] : r.tags.filter((x) => x !== t))
                }
              />
              {l}
            </label>
          ))}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={r.active}
              onChange={(e) => set("active", e.target.checked)}
            />
            Visible in shop
          </label>
        </div>
        <div className="flex gap-3 sm:col-span-2">
          <button disabled={busy} className={btn}>
            Save
          </button>
          <button type="button" onClick={onClose} className={btnOutline}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
