import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { productsQuery } from "@/lib/products";
import { settingsQuery, useSettings } from "@/lib/settings";
import { useStore } from "@/lib/store";
import { Summary, useCartTotals } from "./cart";
import { btn } from "@/components/site";

export const Route = createFileRoute("/checkout")({
  staticData: { sitemap: false },
  loader: async ({ context }) => {
    const [, settings] = await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(settingsQuery),
    ]);
    return settings;
  },
  head: ({ loaderData }) => {
    const title = `Checkout — ${loaderData?.branding.name ?? "Store"}`;
    return {
      meta: [
        { title },
        { name: "robots", content: "noindex" },
        { name: "description", content: "Complete your order using an available payment method." },
        { property: "og:title", content: title },
        { property: "og:description", content: "Complete your order." },
        { property: "og:site_name", content: loaderData?.branding.name ?? "Store" },
      ],
    };
  },
  component: Checkout,
});

const field =
  "w-full border-b border-foreground/40 bg-transparent py-3 text-sm outline-none focus:border-accent";

function Checkout() {
  const { clear } = useStore();
  const t = useCartTotals();
  const settings = useSettings();
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<"cod" | "bank" | "">("");
  const availablePayments: ("cod" | "bank")[] = [
    ...(settings.payments.codEnabled ? ["cod" as const] : []),
    ...(settings.payments.bankEnabled ? ["bank" as const] : []),
  ];
  const payment =
    selectedPayment !== "" && availablePayments.includes(selectedPayment)
      ? selectedPayment
      : (availablePayments[0] ?? "");
  const productCodesReady = t.lines.length > 0 && t.lines.every((line) => line.p.productCode);
  if (done)
    return (
      <div className="py-32 text-center">
        <p className="eyebrow text-muted-foreground">Order #{done}</p>
        <h1 className="mt-3 text-5xl">Thank you.</h1>
        <p className="mt-3 text-muted-foreground">We'll call you to confirm your order.</p>
        <Link to="/shop" className={`${btn} mt-8`}>
          Keep shopping
        </Link>
      </div>
    );
  if (!t.lines.length)
    return (
      <div className="py-32 text-center">
        <h1 className="text-4xl">Your bag is empty</h1>
        <Link to="/shop" className="mt-6 inline-block underline">
          Shop now
        </Link>
      </div>
    );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    if (!payment) {
      toast.error("No payment method is currently available.");
      return;
    }
    setBusy(true);
    const { data: orderNumber, error } = await supabase.rpc("place_order", {
      _customer_name: g("name"),
      _phone: g("phone"),
      _email: g("email") || null,
      _address: g("address") + (g("postal") ? `, ${g("postal")}` : ""),
      _city: g("city"),
      _payment: payment,
      _items: t.lines.map((l) => ({
        slug: l.slug,
        size: l.size,
        color: l.color || null,
        qty: l.qty,
      })),
      _sender_account_name: payment === "bank" ? g("senderAccountName") : null,
      _transaction_number: payment === "bank" ? g("transactionNumber") || null : null,
      _payment_reference: payment === "bank" ? g("paymentReference") || null : null,
    });
    setBusy(false);
    if (error || !orderNumber) {
      toast.error(
        error ? `Couldn't place your order: ${error.message}` : "Couldn't place your order.",
      );
      return;
    }
    clear();
    setDone(orderNumber);
  }

  return (
    <form
      onSubmit={submit}
      className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_340px]"
    >
      <div className="space-y-4">
        <h1 className="text-5xl">Checkout</h1>
        <input name="name" required maxLength={100} placeholder="Full name" className={field} />
        <input
          name="phone"
          required
          type="tel"
          maxLength={20}
          placeholder="Phone (03xx xxxxxxx)"
          className={field}
        />
        <input
          name="email"
          type="email"
          maxLength={255}
          placeholder="Email (optional)"
          className={field}
        />
        <input name="address" required maxLength={300} placeholder="Address" className={field} />
        <div className="grid grid-cols-2 gap-4">
          <input name="city" required maxLength={80} placeholder="City" className={field} />
          <input name="postal" maxLength={10} placeholder="Postal code" className={field} />
        </div>
        <p className="eyebrow pt-6">Payment</p>
        {settings.payments.codEnabled && (
          <label className="flex items-center gap-3 border p-4 text-sm">
            <input
              type="radio"
              name="pay"
              value="cod"
              checked={payment === "cod"}
              onChange={() => setSelectedPayment("cod")}
            />
            Cash on delivery
          </label>
        )}
        {settings.payments.bankEnabled && (
          <label className="flex items-center gap-3 border p-4 text-sm">
            <input
              type="radio"
              name="pay"
              value="bank"
              checked={payment === "bank"}
              onChange={() => setSelectedPayment("bank")}
            />
            Online bank transfer
          </label>
        )}
        {!availablePayments.length && (
          <p className="border border-destructive p-4 text-sm text-destructive">
            Online ordering is temporarily unavailable.
          </p>
        )}
        {t.lines.length > 0 && !productCodesReady && (
          <p role="alert" className="border border-destructive p-4 text-sm text-destructive">
            Order placement is temporarily unavailable while the store database is updated. Please
            try again later.
          </p>
        )}
        {payment === "bank" && (
          <div className="space-y-3 border bg-muted p-4 text-sm">
            <p className="font-medium">Transfer payment to</p>
            <p>
              {settings.payments.bankName}
              <br />
              Account holder: {settings.payments.accountHolder}
              <br />
              Account number: {settings.payments.accountNumber}
              <br />
              IBAN: {settings.payments.iban}
              {settings.payments.branch && (
                <>
                  <br />
                  Branch: {settings.payments.branch}
                </>
              )}
            </p>
            {settings.payments.branchCode && <p>Branch code: {settings.payments.branchCode}</p>}
            {settings.payments.instructions && (
              <p className="whitespace-pre-line">{settings.payments.instructions}</p>
            )}
            <label className="block text-xs">
              Sender account name <span className="text-destructive">*</span>
              <input
                name="senderAccountName"
                required
                maxLength={120}
                className={field}
                placeholder="Name on the account used to pay"
              />
            </label>
            <label className="block text-xs">
              Transaction number (optional)
              <input
                name="transactionNumber"
                maxLength={100}
                className={field}
                placeholder="Transaction ID"
              />
            </label>
            <label className="block text-xs">
              Payment reference (optional)
              <input name="paymentReference" maxLength={100} className={field} />
            </label>
          </div>
        )}
      </div>
      <Summary {...t}>
        <button
          type="submit"
          disabled={busy || !availablePayments.length || !productCodesReady}
          className={`${btn} mt-6 w-full`}
        >
          {busy ? "Placing…" : "Place order"}
        </button>
      </Summary>
    </form>
  );
}
