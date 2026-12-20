import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { settingsQuery, useSettings } from "@/lib/settings";
import { btn } from "@/components/site";

export const Route = createFileRoute("/_authenticated/admin/payments")({
  staticData: { sitemap: false },
  component: PaymentSettings,
});

const input = "mt-1 w-full border bg-background px-3 py-2 text-sm";

function PaymentSettings() {
  const current = useSettings();
  const queryClient = useQueryClient();
  const [settings, setSettings] = useState(current);
  const [busy, setBusy] = useState(false);

  useEffect(() => setSettings(current), [current]);

  function updatePayments(patch: Partial<typeof settings.payments>) {
    setSettings((state) => ({
      ...state,
      payments: { ...state.payments, ...patch },
    }));
  }

  async function save() {
    const payments = settings.payments;
    if (
      payments.bankName.length > 100 ||
      payments.accountHolder.length > 120 ||
      payments.accountNumber.length > 64 ||
      payments.iban.length > 64 ||
      payments.branch.length > 150 ||
      payments.branchCode.length > 32 ||
      payments.instructions.length > 2000
    ) {
      toast.error("Payment details exceed their allowed lengths.");
      return;
    }
    if (
      payments.bankEnabled &&
      (!payments.bankName.trim() ||
        !payments.accountHolder.trim() ||
        !payments.accountNumber.trim() ||
        !payments.iban.trim())
    ) {
      toast.error(
        "Enter the bank name, account holder, account number, and IBAN before enabling bank payment.",
      );
      return;
    }

    setBusy(true);
    const { error } = await supabase
      .from("site_settings")
      .upsert({ id: 1, data: settings, updated_at: new Date().toISOString() })
      .select("id")
      .single();
    setBusy(false);
    if (error) {
      toast.error(`Could not save payment settings: ${error.message}`);
      return;
    }

    queryClient.setQueryData(settingsQuery.queryKey, settings);
    toast.success("Payment settings saved");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl">Payment Settings</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Configure checkout payment methods and the bank details shown to customers.
      </p>

      <section className="mt-8 border bg-card p-5">
        <h2 className="text-2xl">Cash on delivery</h2>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <Switch
            aria-label="Enable Cash on Delivery"
            checked={settings.payments.codEnabled}
            onCheckedChange={(codEnabled) => updatePayments({ codEnabled })}
          />
          <span>Enable Cash on Delivery</span>
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <h2 className="text-2xl">Online bank payment</h2>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <Switch
            aria-label="Enable online bank payment"
            checked={settings.payments.bankEnabled}
            onCheckedChange={(bankEnabled) => updatePayments({ bankEnabled })}
          />
          <span>Enable online bank payment</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs">
            Bank name
            <input
              className={input}
              maxLength={100}
              value={settings.payments.bankName}
              onChange={(event) => updatePayments({ bankName: event.target.value })}
            />
          </label>
          <label className="text-xs">
            Account holder name
            <input
              className={input}
              maxLength={120}
              value={settings.payments.accountHolder}
              onChange={(event) => updatePayments({ accountHolder: event.target.value })}
            />
          </label>
          <label className="text-xs">
            Account number
            <input
              className={input}
              maxLength={64}
              value={settings.payments.accountNumber}
              onChange={(event) => updatePayments({ accountNumber: event.target.value })}
            />
          </label>
          <label className="text-xs">
            IBAN
            <input
              className={input}
              maxLength={64}
              value={settings.payments.iban}
              onChange={(event) => updatePayments({ iban: event.target.value })}
            />
          </label>
          <label className="text-xs">
            Branch name (optional)
            <input
              className={input}
              maxLength={150}
              value={settings.payments.branch}
              onChange={(event) => updatePayments({ branch: event.target.value })}
            />
          </label>
          <label className="text-xs">
            Branch code (optional)
            <input
              className={input}
              maxLength={32}
              value={settings.payments.branchCode}
              onChange={(event) => updatePayments({ branchCode: event.target.value })}
            />
          </label>
          <label className="text-xs sm:col-span-2">
            Payment instructions (optional)
            <textarea
              className={input}
              rows={4}
              maxLength={2000}
              value={settings.payments.instructions}
              onChange={(event) => updatePayments({ instructions: event.target.value })}
            />
          </label>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!window.confirm("Clear bank details and disable online bank payment?")) return;
            updatePayments({
              bankEnabled: false,
              bankName: "",
              accountHolder: "",
              accountNumber: "",
              iban: "",
              branch: "",
              branchCode: "",
              instructions: "",
            });
          }}
          className="mt-5 text-xs text-destructive underline"
        >
          Clear bank details
        </button>
      </section>

      <button onClick={() => void save()} disabled={busy} className={`${btn} mt-6`}>
        {busy ? "Saving…" : "Save payment settings"}
      </button>
    </div>
  );
}
