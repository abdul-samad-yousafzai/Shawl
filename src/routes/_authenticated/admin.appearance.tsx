import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { defaultSettings, themeCss, useSettings, type Settings } from "@/lib/settings";
import { btn, btnOutline } from "@/components/site";

export const Route = createFileRoute("/_authenticated/admin/appearance")({
  staticData: { sitemap: false },
  component: Appearance,
});

const colorLabels: [keyof Settings["colors"], string][] = [
  ["primary", "Primary"],
  ["secondary", "Secondary"],
  ["accent", "Accent"],
  ["background", "Background"],
  ["text", "Text"],
  ["button", "Button"],
  ["buttonHover", "Button hover"],
  ["border", "Border"],
  ["sale", "Sale badge"],
  ["announce", "Announcement bar"],
];
const input = "w-full border bg-background px-3 py-2 text-sm";

function Appearance() {
  const current = useSettings();
  const qc = useQueryClient();
  const [s, setS] = useState<Settings>(current);
  const [busy, setBusy] = useState(false);
  useEffect(() => setS(current), [current]);

  const color = (k: keyof Settings["colors"], v: string) =>
    setS((x) => ({ ...x, colors: { ...x.colors, [k]: v } }));
  const line = <K extends keyof Settings["line"]>(k: K, v: Settings["line"][K]) =>
    setS((x) => ({ ...x, line: { ...x.line, [k]: v } }));
  const store = <K extends keyof Settings["store"]>(k: K, v: Settings["store"][K]) =>
    setS((x) => ({ ...x, store: { ...x.store, [k]: v } }));

  async function save() {
    setBusy(true);
    const { error } = await supabase
      .from("site_settings")
      .upsert({ id: 1, data: s, updated_at: new Date().toISOString() })
      .select("id")
      .single();
    setBusy(false);
    if (error) return void toast.error(error.message);
    qc.setQueryData(["settings"], s);
    toast.success("Saved — your shop is updated");
  }

  return (
    <div className="max-w-3xl">
      <style>{themeCss(s)}</style>
      <h1 className="text-4xl">Appearance</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Changes preview here instantly. Press Save to publish them to the shop.
      </p>

      <section className="mt-8 border bg-card p-5">
        <h2 className="text-2xl">Colours</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {colorLabels.map(([k, l]) => (
            <label key={k} className="flex items-center gap-3 text-sm">
              <input
                type="color"
                value={s.colors[k]}
                onChange={(e) => color(k, e.target.value)}
                className="h-9 w-12 shrink-0 cursor-pointer border"
              />
              <span className="min-w-0 flex-1">{l}</span>
              <span className="font-mono text-xs text-muted-foreground">{s.colors[k]}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <h2 className="text-2xl">Colour line</h2>
        <div className="color-line mt-4" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={s.line.enabled}
              onChange={(e) => line("enabled", e.target.checked)}
            />
            Show the line
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={s.line.animated}
              onChange={(e) => line("animated", e.target.checked)}
            />
            Animated (off = still)
          </label>
          <label className="text-xs">
            Thickness: {s.line.thickness}px
            <input
              type="range"
              min={1}
              max={8}
              value={s.line.thickness}
              onChange={(e) => line("thickness", Number(e.target.value))}
              className="w-full"
            />
          </label>
          <label className="text-xs">
            Speed: {s.line.speed}s per loop (higher = slower)
            <input
              type="range"
              min={2}
              max={30}
              value={s.line.speed}
              onChange={(e) => line("speed", Number(e.target.value))}
              className="w-full"
            />
          </label>
          <label className="text-xs">
            Direction: {s.line.direction}°
            <input
              type="range"
              min={0}
              max={360}
              step={15}
              value={s.line.direction}
              onChange={(e) => line("direction", Number(e.target.value))}
              className="w-full"
            />
          </label>
          <div className="flex items-center gap-3 text-xs">
            {(["c1", "c2", "c3"] as const).map((k, i) => (
              <label key={k} className="flex items-center gap-1">
                Colour {i + 1}
                <input
                  type="color"
                  value={s.line[k]}
                  onChange={(e) => line(k, e.target.value)}
                  className="h-8 w-10 border"
                />
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <h2 className="text-2xl">Store details</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs sm:col-span-2">
            Announcement bar text
            <input
              className={input}
              value={s.store.announcement}
              onChange={(e) => store("announcement", e.target.value)}
            />
          </label>
          <label className="text-xs">
            Free delivery over (Rs.)
            <input
              type="number"
              min={0}
              className={input}
              value={s.store.freeShippingOver}
              onChange={(e) => store("freeShippingOver", Number(e.target.value))}
            />
          </label>
          <label className="text-xs">
            Delivery fee (Rs.)
            <input
              type="number"
              min={0}
              className={input}
              value={s.store.shippingFee}
              onChange={(e) => store("shippingFee", Number(e.target.value))}
            />
          </label>
          <label className="text-xs">
            Contact email
            <input
              className={input}
              value={s.store.email}
              onChange={(e) => store("email", e.target.value)}
            />
          </label>
          <label className="text-xs">
            Phone
            <input
              className={input}
              value={s.store.phone}
              onChange={(e) => store("phone", e.target.value)}
            />
          </label>
          <label className="text-xs sm:col-span-2">
            Opening hours
            <input
              className={input}
              value={s.store.hours}
              onChange={(e) => store("hours", e.target.value)}
            />
          </label>
        </div>
      </section>

      <div className="mt-6 flex gap-3">
        <button disabled={busy} onClick={save} className={btn}>
          {busy ? "Saving…" : "Save"}
        </button>
        <button onClick={() => setS(defaultSettings)} className={btnOutline}>
          Reset to default
        </button>
      </div>
    </div>
  );
}
