import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext();

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage("saree-cart", []));
  const [wishlist, setWishlist] = useState(() => readStorage("saree-wishlist", []));
  const [user, setUser] = useState(() => readStorage("saree-user", null));
  const [orders, setOrders] = useState(() => readStorage("saree-orders", []));

  useEffect(() => localStorage.setItem("saree-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("saree-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("saree-user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("saree-orders", JSON.stringify(orders)), [orders]);

  const addToCart = (product) => {
    setCart((previous) => {
      const found = previous.find((item) => item.id === product.id);
      if (found) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart((previous) => previous.filter((item) => item.id !== id));

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.filter((item) => item.id !== product.id)
        : [...previous, product]
    );
  };

  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  const placeOrder = (details) => {
    const order = {
      id: `SS${Date.now().toString().slice(-8)}`,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      details,
      status: "Order enquiry received",
      date: new Date().toLocaleString("en-IN"),
    };

    setOrders((previous) => [order, ...previous]);
    setCart([]);
    return order;
  };

  const logout = () => setUser(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        setUser,
        logout,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);