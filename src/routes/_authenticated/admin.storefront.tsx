import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSettings, type Settings } from "@/lib/settings";
import { btn, btnOutline } from "@/components/site";
import heroImage from "@/assets/hero.jpg";

export const Route = createFileRoute("/_authenticated/admin/storefront")({
  staticData: { sitemap: false },
  component: Storefront,
});

const input = "mt-1 w-full border bg-background px-3 py-2 text-sm";
type NavigationItem = Settings["navigation"][number];
type Category = Settings["categories"][number];

function isValidHref(value: string) {
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function Storefront() {
  const current = useSettings();
  const queryClient = useQueryClient();
  const [settings, setSettings] = useState<Settings>(current);
  const [busy, setBusy] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);

  useEffect(() => setSettings(current), [current]);

  function updateHero(patch: Partial<Settings["hero"]>) {
    setSettings((state) => ({ ...state, hero: { ...state.hero, ...patch } }));
  }

  function updateHeroButton(
    key: "primaryButton" | "secondaryButton",
    patch: Partial<Settings["hero"]["primaryButton"]>,
  ) {
    setSettings((state) => ({
      ...state,
      hero: { ...state.hero, [key]: { ...state.hero[key], ...patch } },
    }));
  }

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((state) => ({ ...state, [key]: value }));
  }

  async function uploadHeroImage(file: File) {
    const extensions: Record<string, string> = {
      "image/avif": "avif",
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };
    const extension = extensions[file.type];
    if (!extension) return void toast.error("Choose a JPG, PNG, WebP, or AVIF image.");
    if (file.size > 10 * 1024 * 1024)
      return void toast.error("Hero images must be 10 MB or smaller.");

    setImageBusy(true);
    const path = `hero/${crypto.randomUUID()}.${extension}`;
    const bucket = supabase.storage.from("products");
    const { error } = await bucket.upload(path, file, {
      cacheControl: "31536000",
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      setImageBusy(false);
      const message = error.message.includes("Bucket not found")
        ? "The product image bucket is missing. Apply the Supabase storage migration to this project and retry."
        : error.message;
      return void toast.error(`Could not upload hero image: ${message}`);
    }

    const { data, error: signedUrlError } = await bucket.createSignedUrl(
      path,
      60 * 60 * 24 * 365 * 10,
    );
    if (signedUrlError) {
      setImageBusy(false);
      return void toast.error(`Could not prepare hero image: ${signedUrlError.message}`);
    }

    updateHero({ image: data.signedUrl });
    setImageBusy(false);
    toast.success("Hero image uploaded. Save storefront settings to publish it.");
  }

  function updateNavigation(id: string, patch: Partial<NavigationItem>) {
    update(
      "navigation",
      settings.navigation.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  function updateCategory(id: string, patch: Partial<Category>) {
    update(
      "categories",
      settings.categories.map((category) =>
        category.id === id ? { ...category, ...patch } : category,
      ),
    );
  }

  function addNavigation() {
    update("navigation", [
      ...settings.navigation,
      {
        id: crypto.randomUUID(),
        label: "New link",
        href: "/shop",
        enabled: true,
        position: settings.navigation.length,
      },
    ]);
  }

  function addCategory() {
    update("categories", [
      ...settings.categories,
      {
        id: `new-category-${crypto.randomUUID().slice(0, 8)}`,
        label: "New category",
        enabled: true,
        position: settings.categories.length,
      },
    ]);
  }

  function removeNavigation(id: string) {
    if (!window.confirm("Delete this navigation item?")) return;
    update(
      "navigation",
      settings.navigation.filter((item) => item.id !== id),
    );
  }

  async function removeCategory(id: string) {
    if (settings.categories.length === 1)
      return void toast.error("Keep at least one category for products.");
    if (!window.confirm("Delete this category? Products assigned to it must be moved first."))
      return;
    const { count, error } = await supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("category", id);
    if (error) return void toast.error(`Could not check products: ${error.message}`);
    if (count)
      return void toast.error("Move or delete its products before deleting this category.");
    update(
      "categories",
      settings.categories.filter((category) => category.id !== id),
    );
  }

  function validate() {
    if (!settings.branding.name.trim() || settings.branding.name.length > 80)
      return "Store name must be between 1 and 80 characters.";
    if (settings.branding.tagline.length > 180)
      return "Website tagline must be 180 characters or fewer.";
    if (!settings.hero.heading.trim() || settings.hero.heading.length > 200)
      return "Hero heading must be between 1 and 200 characters.";
    if (settings.hero.eyebrow.length > 200) return "Hero subtitle must be 200 characters or fewer.";
    if (!settings.hero.imageAlt.trim() || settings.hero.imageAlt.length > 300)
      return "Hero image description must be between 1 and 300 characters.";
    if (!settings.about.heading.trim() || !settings.about.storyHeading.trim())
      return "About and story headings cannot be empty.";
    if (settings.about.introduction.length > 10000 || settings.about.story.length > 10000)
      return "About content must be 10,000 characters or fewer per section.";
    if (new Set(settings.navigation.map((item) => item.id)).size !== settings.navigation.length)
      return "Navigation item IDs must be unique.";
    if (
      settings.navigation.some(
        (item) =>
          !item.label.trim() ||
          item.label.length > 80 ||
          !isValidHref(item.href) ||
          !Number.isInteger(item.position) ||
          item.position < 0,
      )
    ) {
      return "Every navigation item needs a short label and a valid site or http(s) link.";
    }
    if (
      new Set(settings.categories.map((category) => category.id)).size !==
      settings.categories.length
    )
      return "Category IDs must be unique.";
    if (
      settings.categories.some(
        (category) =>
          !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.id) ||
          !category.label.trim() ||
          category.label.length > 80 ||
          !Number.isInteger(category.position) ||
          category.position < 0,
      )
    ) {
      return "Category IDs must be unique lowercase URL slugs, category labels must be short, and positions must be valid.";
    }
    for (const button of [settings.hero.primaryButton, settings.hero.secondaryButton]) {
      if (
        button.enabled &&
        (!button.label.trim() || button.label.length > 80 || !isValidHref(button.href))
      )
        return "Enabled hero buttons need a short label and a valid site or http(s) link.";
    }
    return null;
  }

  async function save() {
    const validationError = validate();
    if (validationError) return void toast.error(validationError);
    setBusy(true);
    const { error } = await supabase
      .from("site_settings")
      .upsert({ id: 1, data: settings, updated_at: new Date().toISOString() })
      .select("id")
      .single();
    setBusy(false);
    if (error) return void toast.error(`Could not save storefront settings: ${error.message}`);
    queryClient.setQueryData(["settings"], settings);
    toast.success("Storefront settings saved");
  }

  const textField = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options?: { multiline?: boolean; rows?: number },
  ) => (
    <label className="block text-xs">
      {label}
      {options?.multiline ? (
        <textarea
          rows={options.rows ?? 4}
          className={input}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input className={input} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl">Storefront</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage branding, homepage content, navigation, and product categories.
      </p>

      <section className="mt-8 border bg-card p-5">
        <h2 className="text-2xl">Branding</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {textField("Store name", settings.branding.name, (name) =>
            update("branding", { ...settings.branding, name }),
          )}
          {textField("Website tagline", settings.branding.tagline, (tagline) =>
            update("branding", { ...settings.branding, tagline }),
          )}
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <h2 className="text-2xl">Homepage hero</h2>
        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,240px)_1fr]">
            <img
              src={settings.hero.image || heroImage}
              alt={settings.hero.imageAlt}
              className="aspect-[16/10] w-full bg-muted object-cover object-top"
            />
            <div className="space-y-3">
              <label className="block text-xs">
                Hero banner image (JPG, PNG, WebP, or AVIF; 10 MB maximum)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  disabled={imageBusy || busy}
                  className="mt-2 block w-full text-sm"
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0];
                    event.currentTarget.value = "";
                    if (file) void uploadHeroImage(file);
                  }}
                />
              </label>
              {settings.hero.image && (
                <button
                  disabled={imageBusy || busy}
                  onClick={() => updateHero({ image: "" })}
                  className="text-xs underline"
                >
                  Use original hero image
                </button>
              )}
              {textField("Image description (alt text)", settings.hero.imageAlt, (imageAlt) =>
                updateHero({ imageAlt }),
              )}
              {imageBusy && <p className="text-xs text-muted-foreground">Uploading image…</p>}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.hero.subtitleEnabled}
              onChange={(event) => updateHero({ subtitleEnabled: event.target.checked })}
            />
            Show subtitle
          </label>
          {textField("Subtitle", settings.hero.eyebrow, (eyebrow) => updateHero({ eyebrow }))}
          {textField("Main heading", settings.hero.heading, (heading) => updateHero({ heading }))}
          <div className="grid gap-4 md:grid-cols-2">
            {(["primaryButton", "secondaryButton"] as const).map((key) => (
              <div key={key} className="space-y-3 border p-4">
                <h3 className="text-lg">
                  {key === "primaryButton" ? "First button" : "Second button"}
                </h3>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={settings.hero[key].enabled}
                    onChange={(event) => updateHeroButton(key, { enabled: event.target.checked })}
                  />
                  Enabled
                </label>
                {textField("Button text", settings.hero[key].label, (label) =>
                  updateHeroButton(key, { label }),
                )}
                {textField("Button link", settings.hero[key].href, (href) =>
                  updateHeroButton(key, { href }),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <h2 className="text-2xl">About us and our story</h2>
        <div className="mt-4 space-y-4">
          {textField("About heading", settings.about.heading, (heading) =>
            update("about", { ...settings.about, heading }),
          )}
          {textField(
            "Store introduction (separate paragraphs with a blank line)",
            settings.about.introduction,
            (introduction) => update("about", { ...settings.about, introduction }),
            { multiline: true, rows: 7 },
          )}
          {textField("Our Story heading", settings.about.storyHeading, (storyHeading) =>
            update("about", { ...settings.about, storyHeading }),
          )}
          {textField(
            "Our Story content",
            settings.about.story,
            (story) => update("about", { ...settings.about, story }),
            { multiline: true, rows: 6 },
          )}
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl">Header navigation</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Links are shown in ascending position order.
            </p>
          </div>
          <button onClick={addNavigation} className={btnOutline}>
            Add menu item
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {settings.navigation
            .slice()
            .sort((a, b) => a.position - b.position)
            .map((item) => (
              <div
                key={item.id}
                className="grid gap-3 border p-4 md:grid-cols-[1fr_1.5fr_90px_auto_auto] md:items-end"
              >
                {textField("Label", item.label, (label) => updateNavigation(item.id, { label }))}
                {textField("Link", item.href, (href) => updateNavigation(item.id, { href }))}
                <label className="block text-xs">
                  Position
                  <input
                    type="number"
                    min={0}
                    className={input}
                    value={item.position}
                    onChange={(event) =>
                      updateNavigation(item.id, { position: Number(event.target.value) })
                    }
                  />
                </label>
                <label className="flex items-center gap-2 pb-2 text-xs">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={(event) =>
                      updateNavigation(item.id, { enabled: event.target.checked })
                    }
                  />
                  Enabled
                </label>
                <button
                  onClick={() => removeNavigation(item.id)}
                  className="pb-2 text-xs text-destructive underline"
                >
                  Delete
                </button>
              </div>
            ))}
          {!settings.navigation.length && (
            <p className="text-sm text-muted-foreground">
              No menu items. Add one to show navigation links.
            </p>
          )}
        </div>
      </section>

      <section className="mt-6 border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl">Categories</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Disabled categories and their products are hidden from the shop and homepage.
            </p>
          </div>
          <button onClick={addCategory} className={btnOutline}>
            Add category
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {settings.categories
            .slice()
            .sort((a, b) => a.position - b.position)
            .map((category) => (
              <div
                key={category.id}
                className="grid gap-3 border p-4 sm:grid-cols-[1fr_1fr_90px_auto_auto] sm:items-end"
              >
                <label className="block text-xs">
                  Category ID
                  <input
                    className={input}
                    value={category.id}
                    disabled={current.categories.some((item) => item.id === category.id)}
                    onChange={(event) => updateCategory(category.id, { id: event.target.value })}
                  />
                </label>
                {textField("Label", category.label, (label) =>
                  updateCategory(category.id, { label }),
                )}
                <label className="block text-xs">
                  Position
                  <input
                    type="number"
                    min={0}
                    className={input}
                    value={category.position}
                    onChange={(event) =>
                      updateCategory(category.id, { position: Number(event.target.value) })
                    }
                  />
                </label>
                <label className="flex items-center gap-2 pb-2 text-xs">
                  <input
                    type="checkbox"
                    checked={category.enabled}
                    onChange={(event) =>
                      updateCategory(category.id, { enabled: event.target.checked })
                    }
                  />
                  Enabled
                </label>
                <button
                  onClick={() => void removeCategory(category.id)}
                  className="pb-2 text-xs text-destructive underline"
                >
                  Delete
                </button>
              </div>
            ))}
          {!settings.categories.length && (
            <p className="text-sm text-muted-foreground">
              No categories. Add one before publishing products.
            </p>
          )}
        </div>
      </section>

      <div className="mt-6">
        <button disabled={busy || imageBusy} onClick={() => void save()} className={btn}>
          {busy ? "Saving…" : "Save storefront settings"}
        </button>
      </div>
    </div>
  );
}
