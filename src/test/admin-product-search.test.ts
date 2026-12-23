import { describe, expect, it } from "vitest";
import { matchesAdminProductSearch } from "@/lib/admin-product-search";

describe("matchesAdminProductSearch", () => {
  const product = { name: "Linen Shirt", product_code: "SKU-1001" };

  it("matches product names and product codes without regard to case", () => {
    expect(matchesAdminProductSearch(product, "linen")).toBe(true);
    expect(matchesAdminProductSearch(product, "sku-1001")).toBe(true);
  });

  it("trims the search and includes products when the query is empty", () => {
    expect(matchesAdminProductSearch(product, "  LINEN  ")).toBe(true);
    expect(matchesAdminProductSearch(product, "  ")).toBe(true);
  });

  it("does not match unrelated text or missing product codes", () => {
    expect(matchesAdminProductSearch(product, "trousers")).toBe(false);
    expect(matchesAdminProductSearch({ name: "Linen Shirt" }, "sku")).toBe(false);
  });
});
