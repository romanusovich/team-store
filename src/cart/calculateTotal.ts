import type { CartItem } from "./types";

export interface CartTotals {
  subtotal: number;
  discount: number;
  total: number;
}

export function calculateTotal(
  _items: Pick<CartItem, "price" | "quantity">[],
  _promoCode?: string,
): CartTotals {
  throw new Error("Not implemented");
}
