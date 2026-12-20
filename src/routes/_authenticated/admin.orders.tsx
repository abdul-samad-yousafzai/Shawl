import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatPKR, resolveImage } from "@/lib/products";
export const Route = createFileRoute("/_authenticated/admin/orders")({
  staticData: { sitemap: false },
  component: Orders,
});

const orderStatuses = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "rejected",
];
const paymentStatuses = ["pending_verification", "verified", "rejected"];
const input = "border bg-background px-3 py-2 text-sm";

type Item = {
  product_code?: string;
  name?: string;
  image?: string;
  slug?: string;
  size?: string;
  color?: string | null;
  qty: number;
  unit_price?: number;
  price?: number;
  total_price?: number;
};

function paymentStatusLabel(status: string | null) {
  if (!status) return "Not applicable";
  return status
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function Orders() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [orderStatus, setOrderStatus] = useState("all");
  const [paymentMethod, setPaymentMethod] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const { data = [], error } = useQuery({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  async function updateOrderStatus(id: string, status: string) {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return void toast.error(`Could not update order: ${error.message}`);
    toast.success(status === "rejected" ? "Order rejected" : "Order status updated");
    await qc.invalidateQueries({ queryKey: ["admin", "orders"] });
  }

  async function setPaymentVerification(id: string, status: string) {
    const { error } = await supabase.from("orders").update({ payment_status: status }).eq("id", id);
    if (error) return void toast.error(`Could not update payment status: ${error.message}`);
    toast.success(`Payment marked ${paymentStatusLabel(status)}`);
    await qc.invalidateQueries({ queryKey: ["admin", "orders"] });
  }

  const normalizedSearch = search.trim().toLowerCase();
  const list = data.filter((order) => {
    const items = (order.items as Item[]) ?? [];
    const matchesSearch =
      !normalizedSearch ||
      order.order_number.toLowerCase().includes(normalizedSearch) ||
      order.customer_name.toLowerCase().includes(normalizedSearch) ||
      order.phone.toLowerCase().includes(normalizedSearch) ||
      items.some((item) => item.product_code?.toLowerCase().includes(normalizedSearch));
    return (
      matchesSearch &&
      (orderStatus === "all" || order.status === orderStatus) &&
      (paymentMethod === "all" || order.payment === paymentMethod) &&
      (paymentStatus === "all" || (order.payment_status ?? "not_applicable") === paymentStatus)
    );
  });

  return (
    <div>
      <h1 className="text-4xl">Orders</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <label className="text-xs md:col-span-2">
          Search order code, product code, customer, or phone
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Order code or SKU"
            className={`${input} mt-2 w-full`}
          />
        </label>
        <label className="text-xs">
          Order status
          <select
            value={orderStatus}
            onChange={(event) => setOrderStatus(event.target.value)}
            className={`${input} mt-2 w-full capitalize`}
          >
            <option value="all">All order statuses</option>
            {orderStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          Payment method
          <select
            value={paymentMethod}
            onChange={(event) => setPaymentMethod(event.target.value)}
            className={`${input} mt-2 w-full`}
          >
            <option value="all">All payment methods</option>
            <option value="cod">Cash on delivery</option>
            <option value="bank">Online bank transfer</option>
          </select>
        </label>
        <label className="text-xs md:col-start-3 md:col-span-2">
          Payment status
          <select
            value={paymentStatus}
            onChange={(event) => setPaymentStatus(event.target.value)}
            className={`${input} mt-2 w-full capitalize`}
          >
            <option value="all">All payment statuses</option>
            <option value="not_applicable">Not applicable</option>
            {paymentStatuses.map((status) => (
              <option key={status} value={status}>
                {paymentStatusLabel(status)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 divide-y border bg-card">
        {error && (
          <p className="p-6 text-sm text-destructive">
            Orders could not be loaded: {error.message}
          </p>
        )}
        {list.map((order) => {
          const items = (order.items as Item[]) ?? [];
          return (
            <div key={order.id} className="p-4 text-sm">
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto_auto] md:items-center">
                <button
                  onClick={() => setOpen(open === order.id ? null : order.id)}
                  className="min-w-0 text-left"
                >
                  <p className="truncate">
                    {order.order_number} · {order.customer_name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.created_at).toLocaleString("en-PK")} · {order.phone}
                  </p>
                </button>
                <span>{formatPKR(order.total)}</span>
                <span className="text-xs uppercase text-muted-foreground">
                  {order.payment === "bank" ? "Online bank transfer" : "Cash on delivery"}
                </span>
                <select
                  value={order.status}
                  onChange={(event) => void updateOrderStatus(order.id, event.target.value)}
                  className={`${input} capitalize`}
                  aria-label={`Order status for ${order.order_number}`}
                >
                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              {order.status === "pending" && (
                <div className="mt-3 flex gap-4">
                  <button
                    onClick={() => void updateOrderStatus(order.id, "confirmed")}
                    className="text-xs underline"
                  >
                    Confirm order
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm("Reject this order?"))
                        void updateOrderStatus(order.id, "rejected");
                    }}
                    className="text-xs text-destructive underline"
                  >
                    Reject order
                  </button>
                </div>
              )}
              {open === order.id && (
                <div className="mt-4 grid gap-5 bg-muted p-4 md:grid-cols-2">
                  <p className="eyebrow md:col-span-2">Order code · {order.order_number}</p>
                  <div>
                    <p className="eyebrow">Customer and delivery</p>
                    <p className="mt-2">
                      {order.customer_name}
                      <br />
                      {order.phone}
                      {order.email && (
                        <>
                          <br />
                          {order.email}
                        </>
                      )}
                      <br />
                      {order.address}, {order.city}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Ordered {new Date(order.created_at).toLocaleString("en-PK")}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow">Payment</p>
                    <p className="mt-2">
                      Method: {order.payment === "bank" ? "Online bank transfer" : "Cash on delivery"}
                      <br />
                      Status: {paymentStatusLabel(order.payment_status)}
                      {order.sender_account_name && (
                        <>
                          <br />
                          Sender account name: {order.sender_account_name}
                        </>
                      )}
                      {order.transaction_number && (
                        <>
                          <br />
                          Transaction number: {order.transaction_number}
                        </>
                      )}
                      {order.payment_reference && (
                        <>
                          <br />
                          Payment reference: {order.payment_reference}
                        </>
                      )}
                    </p>
                    {order.payment === "bank" && (
                      <label className="mt-3 block text-xs">
                        Payment verification
                        <select
                          value={order.payment_status ?? "pending_verification"}
                          onChange={(event) =>
                            void setPaymentVerification(order.id, event.target.value)
                          }
                          className={`${input} mt-1 w-full capitalize`}
                        >
                          {paymentStatuses.map((status) => (
                            <option key={status} value={status}>
                              {paymentStatusLabel(status)}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <p className="eyebrow">Ordered products</p>
                    <div className="mt-2 space-y-3">
                      {items.map((item, index) => {
                        const unitPrice = item.unit_price ?? item.price ?? 0;
                        const lineTotal = item.total_price ?? unitPrice * item.qty;
                        return (
                          <div
                            key={`${item.product_code ?? item.slug ?? item.name}-${index}`}
                            className="flex items-center gap-3 border-b border-border/60 pb-3 last:border-0"
                          >
                            {item.image && (
                              <img
                                src={resolveImage(item.image)}
                                alt=""
                                className="h-16 w-12 object-cover"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p>{item.name ?? "Product"}</p>
                              <p className="text-xs text-muted-foreground">
                                Product code: {item.product_code ?? "Not recorded"} · Size:{" "}
                                {item.size ?? "—"}
                                {item.color ? ` · Color: ${item.color}` : ""}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {item.qty} × {formatPKR(unitPrice)}
                              </p>
                            </div>
                            <p>{formatPKR(lineTotal)}</p>
                          </div>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-right text-xs text-muted-foreground">
                      Shipping {formatPKR(order.shipping)} · Total {formatPKR(order.total)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {!error && !list.length && <p className="p-6 text-sm text-muted-foreground">No orders.</p>}
      </div>
    </div>
  );
}
