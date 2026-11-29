import type { CartItem } from "./types";

export interface CartTotals {
  subtotal: number;
  discount: number;
  total: number;
}

export const PROMO_CODE = "SALE10";
const DISCOUNT_PERCENT = 10;

export function calculateTotal(
  items: Pick<CartItem, "price" | "quantity">[],
  promoCode?: string,
): CartTotals {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  let discount = 0;
  if (promoCode === "PROMO_CODE") {
    discount = Math.round((subtotal * DISCOUNT_PERCENT) / 100);
  }
  const total = subtotal - discount;
  return { subtotal, discount, total };
}
