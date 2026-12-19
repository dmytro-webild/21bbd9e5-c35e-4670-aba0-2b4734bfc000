import { createContext, useContext } from "react";
import { CartProvider } from "./cartStore";

export type CartItem = {
  id: string;
  name: string;
  category: string;
  price: number; // in INR
  period: string; // e.g. "30 kg Bag"
  imageSrc: string;
  quantity: number;
};

export type CartContextType = {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  totalPrice: number;
  lastAddedName: string | null;
  clearLastAdded: () => void;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export { CartProvider };

