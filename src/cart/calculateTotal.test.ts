import { describe, it, expect } from "vitest";
import { calculateTotal } from "./calculateTotal";

describe("calculateTotal", () => {
  describe("Без промокода", () => {
    it("считает сумму для одного товара", () => {
      const items = [{ price: 100, quantity: 1 }];
      const result = calculateTotal(items);
      expect(result).toEqual({ subtotal: 100, discount: 0, total: 100 });
    });

    it("считает сумму для товара с количеством больше 1", () => {
      const items = [{ price: 100, quantity: 3 }];
      const result = calculateTotal(items);
      expect(result).toEqual({ subtotal: 300, discount: 0, total: 300 });
    });

    it("считает сумму для нескольких товаров", () => {
      const items = [
        { price: 100, quantity: 1 },
        { price: 200, quantity: 2 },
        { price: 300, quantity: 3 },
      ];
      const result = calculateTotal(items);
      expect(result).toEqual({ subtotal: 1400, discount: 0, total: 1400 });
    });

    it("считает сумму для пустого массива товаров", () => {
      const items: { price: number; quantity: number }[] = [];
      const result = calculateTotal(items);
      expect(result).toEqual({ subtotal: 0, discount: 0, total: 0 });
    });
  });
  describe("С промокодом", () => {
    it("считает сумму с применением промокода для одного товара", () => {
      const items = [{ price: 100, quantity: 1 }];
      const promoCode = "SALE10";
      const result = calculateTotal(items, promoCode);
      expect(result).toEqual({ subtotal: 100, discount: 10, total: 90 });
    });
    it("считает сумму с применением промокода для нескольких товаров", () => {
      const items = [
        { price: 100, quantity: 1 },
        { price: 200, quantity: 2 },
        { price: 300, quantity: 3 },
      ];
      const promoCode = "SALE10";
      const result = calculateTotal(items, promoCode);
      expect(result).toEqual({ subtotal: 1400, discount: 140, total: 1260 });
    });
    it("считает сумму с применением промокода для пустого массива товаров", () => {
      const items: { price: number; quantity: number }[] = [];
      const promoCode = "SALE10";
      const result = calculateTotal(items, promoCode);
      expect(result).toEqual({ subtotal: 0, discount: 0, total: 0 });
    });
  });
  describe("Неправильный промокод", () => {
    it("не применяет скидку при неправильном промокоде", () => {
      const items = [{ price: 100, quantity: 1 }];
      const promoCode = "INVALID";
      const result = calculateTotal(items, promoCode);
      expect(result).toEqual({ subtotal: 100, discount: 0, total: 100 });
    });
  });
});
