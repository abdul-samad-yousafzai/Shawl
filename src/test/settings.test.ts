import { describe, expect, it } from "vitest";
import { defaultSettings, mergeSettings } from "@/lib/settings";

describe("mergeSettings", () => {
  it("keeps all existing defaults when the stored row has no settings", () => {
    expect(mergeSettings({})).toEqual(defaultSettings);
  });

  it("fills omitted hero fields when older saved settings contain partial content", () => {
    const settings = mergeSettings({ hero: { heading: "A new heading" } });

    expect(settings.hero.heading).toBe("A new heading");
    expect(settings.hero.image).toBe("");
    expect(settings.hero.imageAlt).toBe(defaultSettings.hero.imageAlt);
    expect(settings.hero.subtitleEnabled).toBe(true);
    expect(settings.hero.primaryButton).toEqual(defaultSettings.hero.primaryButton);
  });

  it("preserves configured hero imagery and calls to action", () => {
    const settings = mergeSettings({
      hero: {
        image: "https://cdn.example/hero.webp",
        imageAlt: "A new seasonal collection",
        primaryButton: { label: "Explore", href: "/shop", enabled: false },
      },
    });

    expect(settings.hero.image).toBe("https://cdn.example/hero.webp");
    expect(settings.hero.imageAlt).toBe("A new seasonal collection");
    expect(settings.hero.primaryButton).toEqual({
      label: "Explore",
      href: "/shop",
      enabled: false,
    });
    expect(settings.hero.secondaryButton).toEqual(defaultSettings.hero.secondaryButton);
  });

  it("merges persisted payment options with safe defaults", () => {
    const settings = mergeSettings({
      payments: {
        codEnabled: false,
        bankEnabled: true,
        bankName: "Example Bank",
        branchCode: "BR-12",
        instructions: "Include the order code in the payment reference.",
      },
    });

    expect(settings.payments).toEqual({
      ...defaultSettings.payments,
      codEnabled: false,
      bankEnabled: true,
      bankName: "Example Bank",
      branchCode: "BR-12",
      instructions: "Include the order code in the payment reference.",
    });
  });

  it("uses saved navigation and categories instead of hardcoded defaults", () => {
    const navigation = [
      { id: "custom", label: "Custom", href: "/custom", enabled: true, position: 0 },
    ];
    const categories = [{ id: "accessories", label: "Accessories", enabled: false, position: 0 }];
    const settings = mergeSettings({ navigation, categories });

    expect(settings.navigation).toEqual(navigation);
    expect(settings.categories).toEqual(categories);
  });
});
