"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { SHEER_SITE } from "@/data/sheerhair/site";
import type { CurrencyCode, SheerProduct, SheerVariant } from "@/data/sheerhair/types";

export interface CartItem {
  handle: string;
  variantId: number;
  variantTitle: string;
  title: string;
  image: string;
  pricePence: number;
  quantity: number;
}

interface SheerContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (pence: number) => string;
  cart: CartItem[];
  totalCount: number;
  subtotalPence: number;
  addToCart: (product: SheerProduct, variant?: SheerVariant, quantity?: number) => void;
  updateQuantity: (variantId: number, quantity: number) => void;
  removeItem: (variantId: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewProduct: SheerProduct | null;
  setQuickViewProduct: (product: SheerProduct | null) => void;
}

const SheerContext = createContext<SheerContextValue | null>(null);

const CART_STORAGE_KEY = "sheerhair-cart-v1";
const CURRENCY_STORAGE_KEY = "sheerhair-currency-v1";
const EMPTY_CART: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedCartRaw: string | null = null;
let cachedCart: CartItem[] = EMPTY_CART;

function subscribeStore(cb: () => void) {
  listeners.add(cb);
  const onStorage = () => cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function notifyStore() {
  for (const l of listeners) l();
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedCartRaw) return cachedCart;
    cachedCartRaw = raw;
    if (!raw) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    cachedCart = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedCart;
  } catch {
    return EMPTY_CART;
  }
}

function writeCart(next: CartItem[]) {
  const serialized = JSON.stringify(next);
  cachedCartRaw = serialized;
  cachedCart = next;
  try {
    localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch {
    /* ignore storage errors */
  }
  notifyStore();
}

function getCurrencySnapshot(): CurrencyCode {
  try {
    const saved = localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode | null;
    if (saved && SHEER_SITE.currencies.some((c) => c.code === saved)) {
      return saved;
    }
  } catch {
    /* ignore */
  }
  return "GBP";
}

export function SheerStoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(subscribeStore, getCartSnapshot, () => EMPTY_CART);
  const currency = useSyncExternalStore(
    subscribeStore,
    getCurrencySnapshot,
    () => "GBP" as CurrencyCode
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<SheerProduct | null>(null);

  const setCurrency = useCallback((code: CurrencyCode) => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    } catch {
      /* ignore storage errors */
    }
    notifyStore();
  }, []);

  const formatPrice = useCallback(
    (pence: number) => {
      const cfg =
        SHEER_SITE.currencies.find((c) => c.code === currency) ?? SHEER_SITE.currencies[0];
      const converted = (pence / 100) * cfg.rateFromGbp;
      return `${cfg.symbol}${converted.toFixed(2)}`;
    },
    [currency]
  );

  const addToCart = useCallback(
    (product: SheerProduct, variant?: SheerVariant, quantity = 1) => {
      const chosen =
        variant ?? product.variants.find((v) => v.available) ?? product.variants[0];
      if (!chosen) return;
      const current = getCartSnapshot();
      const existing = current.find((item) => item.variantId === chosen.id);
      const next = existing
        ? current.map((item) =>
            item.variantId === chosen.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...current,
            {
              handle: product.handle,
              variantId: chosen.id,
              variantTitle: chosen.title,
              title: product.title,
              image: product.featuredImage,
              pricePence: chosen.pricePence,
              quantity,
            },
          ];
      writeCart(next);
      setQuickViewProduct(null);
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((variantId: number, quantity: number) => {
    const current = getCartSnapshot();
    if (quantity <= 0) {
      writeCart(current.filter((item) => item.variantId !== variantId));
      return;
    }
    writeCart(
      current.map((item) =>
        item.variantId === variantId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeItem = useCallback((variantId: number) => {
    const current = getCartSnapshot();
    writeCart(current.filter((item) => item.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_CART);
  }, []);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalPence = useMemo(
    () => cart.reduce((sum, item) => sum + item.pricePence * item.quantity, 0),
    [cart]
  );

  const value = useMemo<SheerContextValue>(
    () => ({
      currency,
      setCurrency,
      formatPrice,
      cart,
      totalCount,
      subtotalPence,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      quickViewProduct,
      setQuickViewProduct,
    }),
    [
      currency,
      setCurrency,
      formatPrice,
      cart,
      totalCount,
      subtotalPence,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      cartOpen,
      searchOpen,
      quickViewProduct,
    ]
  );

  return <SheerContext.Provider value={value}>{children}</SheerContext.Provider>;
}

export function useSheerStore() {
  const ctx = useContext(SheerContext);
  if (!ctx) throw new Error("useSheerStore must be used inside SheerStoreProvider");
  return ctx;
}
