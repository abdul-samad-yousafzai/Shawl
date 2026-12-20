import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatPKR } from "@/lib/products";

export const Route = createFileRoute("/_authenticated/admin/")({
  staticData: { sitemap: false },
  component: Dashboard,
});

function Dashboard() {
  const { data } = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: async () => {
      const [o, p, m] = await Promise.all([
        supabase
          .from("orders")
          .select("id,order_number,customer_name,total,status,created_at")
          .order("created_at", { ascending: false }),
        supabase.from("products").select("id,stock,active"),
        supabase.from("messages").select("id", { count: "exact", head: true }),
      ]);
      return { orders: o.data ?? [], products: p.data ?? [], messages: m.count ?? 0 };
    },
  });
  const orders = data?.orders ?? [];
  const revenue = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "rejected")
    .reduce((s, o) => s + o.total, 0);
  const stats = [
    ["Revenue", formatPKR(revenue)],
    ["Orders", orders.length],
    ["Pending", orders.filter((o) => o.status === "pending").length],
    ["Products", data?.products.length ?? 0],
    ["Low stock", data?.products.filter((p) => p.stock <= 3).length ?? 0],
    ["Messages", data?.messages ?? 0],
  ];
  return (
    <div>
      <h1 className="text-4xl">Dashboard</h1>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-6">
        {stats.map(([k, v]) => (
          <div key={k} className="border bg-card p-4">
            <p className="eyebrow text-muted-foreground">{k}</p>
            <p className="mt-2 text-2xl">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex items-end justify-between">
        <h2 className="text-2xl">Recent orders</h2>
        <Link to="/admin/orders" className="text-sm underline">
          All orders
        </Link>
      </div>
      <div className="mt-4 divide-y border bg-card">
        {orders.slice(0, 6).map((o) => (
          <div key={o.id} className="grid grid-cols-[1fr_auto_auto] gap-4 p-4 text-sm">
            <span className="truncate">
              {o.order_number} · {o.customer_name}
            </span>
            <span className="capitalize text-muted-foreground">{o.status}</span>
            <span>{formatPKR(o.total)}</span>
          </div>
        ))}
        {!orders.length && <p className="p-6 text-sm text-muted-foreground">No orders yet.</p>}
      </div>
    </div>
  );
}
