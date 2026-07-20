"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { products, Product } from "@/lib/products";

export type CartLine = { slug: string; qty: number };

type CartContextType = {
  lines: CartLine[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  items: (CartLine & { product: Product })[];
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "pixio-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const add = (slug: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug);
      if (existing) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { slug, qty: 1 }];
    });
  };

  const remove = (slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  };

  const setQty = (slug: string, qty: number) => {
    if (qty <= 0) return remove(slug);
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, qty } : l)));
  };

  const clear = () => setLines([]);

  const items = lines
    .map((l) => {
      const product = products.find((p) => p.slug === l.slug);
      return product ? { ...l, product } : null;
    })
    .filter((x): x is CartLine & { product: Product } => x !== null);

  const count = items.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = items.reduce((sum, l) => sum + l.qty * l.product.price, 0);

  return (
    <CartContext.Provider
      value={{ lines, add, remove, setQty, clear, count, subtotal, items }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}