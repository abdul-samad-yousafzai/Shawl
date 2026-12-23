type SearchableProduct = {
  name: string;
  product_code?: string | null;
};

export function matchesAdminProductSearch(product: SearchableProduct, search: string) {
  const normalizedSearch = search.trim().toLowerCase();
  if (!normalizedSearch) return true;

  return (
    product.name.toLowerCase().includes(normalizedSearch) ||
    (product.product_code?.toLowerCase().includes(normalizedSearch) ?? false)
  );
}
