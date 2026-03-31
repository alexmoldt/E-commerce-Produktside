// ============================================================
// cartStore.ts
// Global kurv-state styret af Zustand.
// Zustand er et letvægts alternativ til Redux — ingen providers nødvendigt.
// Alle komponenter kan læse og ændre kurven ved at kalde useCartStore().
// ============================================================

import { create } from "zustand";

// Et enkelt produkt i kurven
type CartItem = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  size: string;   // Størrelsen brugeren valgte, fx "M"
  color: string;  // Farven brugeren valgte, fx "Sort"
  quantity: number;
};

// Hele kurv-statens struktur: data + funktioner
type CartStore = {
  items: CartItem[];
  isOpen: boolean; // Styrer om kurv-draweren er åben eller lukket

  addItem: (item: CartItem) => void;
  removeItem: (id: number, size: string) => void;
  updateQuantity: (id: number, size: string, quantity: number) => void;
  toggleCart: () => void;

  // Beregner totalpris for alle varer i kurven
  total: () => number;
  // Beregner det samlede antal varer i kurven (bruges til badge på kurv-ikonet)
  count: () => number;
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (item) => {
    // Tjek om samme produkt i samme størrelse allerede er i kurven
    const existing = get().items.find((i) => i.id === item.id && i.size === item.size);
    if (existing) {
      // Hvis den findes: øg antal med 1 i stedet for at tilføje en ny linje
      set((s) => ({
        items: s.items.map((i) =>
          i.id === item.id && i.size === item.size ? { ...i, quantity: i.quantity + 1 } : i
        ),
      }));
    } else {
      // Ellers: tilføj som ny linje i kurven
      set((s) => ({ items: [...s.items, item] }));
    }
  },

  // Fjern en specifik vare (matchet på id + størrelse)
  removeItem: (id, size) =>
    set((s) => ({ items: s.items.filter((i) => !(i.id === id && i.size === size)) })),

  updateQuantity: (id, size, quantity) =>
    set((s) => ({
      items:
        quantity <= 0
          ? // Hvis antal sættes til 0 eller mindre: fjern varen
            s.items.filter((i) => !(i.id === id && i.size === size))
          : s.items.map((i) => (i.id === id && i.size === size ? { ...i, quantity } : i)),
    })),

  // Åbn/luk kurv-draweren
  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

  // Summér pris × antal for alle varer
  total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

  // Summér antal på tværs af alle varer
  count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
