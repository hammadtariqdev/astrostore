"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { CartItem } from "@/types/order";

const KEY = "cart:v1";
const MAX_QTY = 10;
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cache: { raw: string | null; items: CartItem[] } = { raw: null, items: EMPTY };

function read(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    /* storage unavailable (private mode): fall back to the in-memory cart */
    return cache.items;
  }
  if (raw === cache.raw) return cache.items;
  let items = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : EMPTY;
    if (Array.isArray(parsed)) items = parsed as CartItem[];
  } catch {
    /* corrupt value: treat as empty */
  }
  cache = { raw, items };
  return items;
}

function write(items: CartItem[]) {
  const raw = JSON.stringify(items);
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    /* storage unavailable */
  }
  cache = { raw, items };
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb); // other tabs
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** Cart kept in localStorage and shared between components and tabs. */
export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);

  const add = useCallback((item: CartItem) => {
    const cart = read().map((i) => ({ ...i }));
    const found = cart.find((i) => i.productId === item.productId && i.variantId === item.variantId);
    if (found) found.quantity = Math.min(MAX_QTY, found.quantity + item.quantity);
    else cart.push({ ...item, quantity: Math.min(MAX_QTY, item.quantity) });
    write(cart);
  }, []);

  const setQuantity = useCallback((index: number, quantity: number) => {
    const cart = read().map((i) => ({ ...i }));
    if (!cart[index]) return;
    cart[index].quantity = Math.min(MAX_QTY, Math.max(1, quantity));
    write(cart);
  }, []);

  const remove = useCallback((index: number) => write(read().filter((_, i) => i !== index)), []);
  const clear = useCallback(() => write([]), []);

  return {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    add,
    setQuantity,
    remove,
    clear,
  };
}
