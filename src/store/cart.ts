"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductVariant } from "@/data/products";

export type CartLine = {
  lineId: string;
  productId: string;
  productHandle: string;
  productTitle: string;
  variantId: string;
  variantTitle: string;
  size: string;
  unitPrice: number;
  currency: string;
  quantity: number;
  image: string;
  accentHex: string;
};

type CartState = {
  lines: CartLine[];
  wishlist: string[]; // product handles
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, variant: ProductVariant, qty?: number) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, qty: number) => void;
  clear: () => void;
  toggleWishlist: (handle: string) => void;
  isWishlisted: (handle: string) => boolean;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      wishlist: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      addItem: (product, variant, qty = 1) => {
        const lineId = `${product.id}:${variant.id}`;
        const lines = [...get().lines];
        const existing = lines.find((l) => l.lineId === lineId);
        if (existing) {
          existing.quantity += qty;
        } else {
          lines.push({
            lineId,
            productId: product.id,
            productHandle: product.handle,
            productTitle: product.title,
            variantId: variant.id,
            variantTitle: variant.title,
            size: variant.size,
            unitPrice: variant.price.amount,
            currency: variant.price.currencyCode,
            quantity: qty,
            image: product.heroImage.url,
            accentHex: product.accentHex,
          });
        }
        set({ lines, isOpen: true });
      },

      removeItem: (lineId) =>
        set({ lines: get().lines.filter((l) => l.lineId !== lineId) }),

      updateQuantity: (lineId, qty) =>
        set({
          lines: get()
            .lines.map((l) =>
              l.lineId === lineId ? { ...l, quantity: Math.max(1, qty) } : l,
            )
            .filter((l) => l.quantity > 0),
        }),

      clear: () => set({ lines: [] }),

      toggleWishlist: (handle) => {
        const wishlist = get().wishlist;
        set({
          wishlist: wishlist.includes(handle)
            ? wishlist.filter((h) => h !== handle)
            : [...wishlist, handle],
        });
      },

      isWishlisted: (handle) => get().wishlist.includes(handle),
    }),
    {
      name: "luminite-cart",
      partialize: (s) => ({ lines: s.lines, wishlist: s.wishlist }),
    },
  ),
);

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((n, l) => n + l.quantity, 0);
}
