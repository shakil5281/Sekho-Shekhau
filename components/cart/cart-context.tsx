"use client";

import * as React from "react";
import { toast } from "sonner";
import { getBookBySlug } from "@/lib/books-data";

export type CartLine = { slug: string; quantity: number };

const STORAGE_KEY = "shelfwise-cart";

function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartLine =>
        typeof x === "object" &&
        x !== null &&
        typeof (x as CartLine).slug === "string" &&
        typeof (x as CartLine).quantity === "number"
    );
  } catch {
    return [];
  }
}

function writeCart(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
}

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  add: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = React.createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setLines(readCart());
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    writeCart(lines);
  }, [lines, ready]);

  const itemCount = React.useMemo(
    () => lines.reduce((n, l) => n + l.quantity, 0),
    [lines]
  );

  const add = React.useCallback((slug: string, quantity = 1) => {
    const book = getBookBySlug(slug);
    if (!book) return;
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug);
      if (i === -1) return [...prev, { slug, quantity }];
      const next = [...prev];
      next[i] = { slug, quantity: next[i].quantity + quantity };
      return next;
    });
    toast.success(`Added “${book.title}” to cart`);
  }, []);

  const setQuantity = React.useCallback((slug: string, quantity: number) => {
    if (quantity < 1) {
      setLines((prev) => prev.filter((l) => l.slug !== slug));
      return;
    }
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug);
      if (i === -1) return [...prev, { slug, quantity }];
      const next = [...prev];
      next[i] = { slug, quantity };
      return next;
    });
  }, []);

  const remove = React.useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = React.useCallback(() => setLines([]), []);

  const value = React.useMemo(
    () => ({ lines, itemCount, add, setQuantity, remove, clear }),
    [lines, itemCount, add, setQuantity, remove, clear]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
