import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import hero from "@/assets/hero.jpg";
import { fetchProducts } from "./store.functions";

export type Product = {
  id: string;
  productCode: string | null;
  slug: string;
  name: string;
  category: string;
  price: number;
  salePrice?: number | undefined;
  image: string;
  tags: string[];
  sizes: string[];
  colors: string[];
  description: string;
  stock: number;
};

const local: Record<string, string> = { p1, p2, p3, hero };
export const resolveImage = (img: string) => (img.startsWith("local:") ? (local[img.slice(6)] ?? "") : img);

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: async (): Promise<Product[]> => {
    const rows = await fetchProducts();
    return rows.map((r) => ({
      id: r.id,
      productCode: r.product_code || null,
      slug: r.slug,
      name: r.name,
      category: r.category,
      price: r.price,
      salePrice: r.sale_price ?? undefined,
      image: resolveImage(r.image),
      tags: r.tags,
      sizes: r.sizes,
      colors: r.colors,
      description: r.description,
      stock: r.stock,
    }));
  },
});

export const useProducts = () => useSuspenseQuery(productsQuery).data;

export const formatPKR = (n: number) => "Rs. " + n.toLocaleString("en-PK");
export const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
