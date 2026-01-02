import { create } from "zustand";

export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  type: string; 
  qty: number;
}

export const useCartStore = create<{
  cart: CartItem[];
  addToCart: (item: { id: string | number; name: string; price: number; type: string }) => void;
  removeFromCart: (id: string | number, type: string) => void;
  increaseQty: (id: string | number, type: string) => void;
  decreaseQty: (id: string | number, type: string) => void;
  clearCart: () => void;
}>((set) => ({
  cart: [],

  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find(
        (i) => i.id === item.id && i.type === item.type
      );

      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === item.id && i.type === item.type
              ? { ...i, qty: i.qty + 1 }
              : i
          ),
        };
      }

      return {
        cart: [...state.cart, { ...item, qty: 1 }],
      };
    }),

  removeFromCart: (id, type) =>
    set((state) => ({
      cart: state.cart.filter((i) => !(i.id === id && i.type === type)),
    })),

  increaseQty: (id, type) =>
    set((state) => ({
      cart: state.cart.map((i) =>
        i.id === id && i.type === type ? { ...i, qty: i.qty + 1 } : i
      ),
    })),

  decreaseQty: (id, type) =>
    set((state) => ({
      cart: state.cart
        .map((i) =>
          i.id === id && i.type === type
            ? { ...i, qty: i.qty - 1 }
            : i
        )
        .filter((i) => i.qty > 0),
    })),

  clearCart: () => set({ cart: [] }),
}));
