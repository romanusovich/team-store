import type { CartItem } from "./types";

export interface CartTotals {
  subtotal: number;
  discount: number;
  total: number;
}

export function calculateTotal(
  items: Pick<CartItem, "price" | "quantity">[],
  promoCode?: string,
): CartTotals {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  let discount = 0;
  if (promoCode === "SALE10") {
    discount = Math.round((subtotal * 10) / 100);
  }
  const total = subtotal - discount;
  return { subtotal, discount, total };
}
