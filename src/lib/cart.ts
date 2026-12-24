"use client";

/* The shopping cart. It is remembered in the visitor's own browser
   (localStorage), so it is still there when they come back later.
   Only the piece's id and how many are stored; names and prices always
   come fresh from content/catalogue.ts, so a price change shows at once. */
import { useSyncExternalStore } from "react";

/** piece id ("<collection id>/<piece slug>") -> how many */
export type CartLines = Record<string, number>;

const KEY = "shivelor-cart-v1";
const EMPTY: CartLines = {};
export const MAX_QTY = 20;

let cache: CartLines = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): CartLines {
  try {
    const data: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (!data || typeof data !== "object" || Array.isArray(data)) return EMPTY;
    const lines: CartLines = {};
    for (const [id, qty] of Object.entries(data)) {
      if (typeof qty === "number" && Number.isInteger(qty) && qty > 0) lines[id] = Math.min(qty, MAX_QTY);
    }
    return Object.keys(lines).length ? lines : EMPTY;
  } catch {
    return EMPTY; // private browsing, storage switched off…
  }
}

function current(): CartLines {
  if (!loaded) {
    cache = read();
    loaded = true;
  }
  return cache;
}

function save(next: CartLines) {
  cache = Object.keys(next).length ? next : EMPTY;
  loaded = true;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* the cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // keep two open tabs of the site in step
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    cache = read();
    loaded = true;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The cart, kept up to date. Empty while the page is first loading. */
export function useCart(): CartLines {
  return useSyncExternalStore(subscribe, current, () => EMPTY);
}

export function setQuantity(id: string, qty: number) {
  const next = { ...current() };
  if (qty > 0) next[id] = Math.min(Math.floor(qty), MAX_QTY);
  else delete next[id];
  save(next);
}

export function addToCart(id: string) {
  setQuantity(id, (current()[id] ?? 0) + 1);
}

export function clearCart() {
  save(EMPTY);
}

/** 1500 -> "₹1,500" */
export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
