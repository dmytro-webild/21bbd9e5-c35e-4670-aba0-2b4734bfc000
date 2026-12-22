import React, { useEffect, useState } from "react";
import { CartContext, type CartItem } from "./cartContext";

const STORAGE_KEY = "jbb_seed_cart_v1";

const INITIAL_ITEMS: CartItem[] = [
  {
    id: "syngenta-wheat-20kg",
    name: "Syngenta Wheat Seeds (20 kg)",
    category: "Wheat",
    price: 1500,
    period: "20 kg Bag",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673100-3mlv3ccf.png",
    quantity: 1
  }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return INITIAL_ITEMS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore JSON parse error
    }
    return INITIAL_ITEMS;
  });

  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addToCart = (product: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setLastAddedName(product.name);
    setTimeout(() => {
      setLastAddedName(null);
    }, 4000);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const clearLastAdded = () => setLastAddedName(null);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        totalPrice,
        lastAddedName,
        clearLastAdded
      }}
    >
      {children}
    </CartContext.Provider>
  );
};


