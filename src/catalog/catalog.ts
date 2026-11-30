import type { Product } from "../data/products";
import type { FilterState } from "../store";

export function getFilterProducts(products: Product[], filters: FilterState) {
  
  const query = filters.search && filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesCategory = filters.category === "all" || product.category.toLowerCase().includes(filters.category.toLowerCase());
    
    const matchesPrice = product.price >= filters.minPrice && product.price <= filters.maxPrice;

    return matchesName && matchesCategory && matchesPrice;
  });
  const sort = String(filters.sort).toLowerCase();
  if (sort === "asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }

  if (sort === "desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered
}

