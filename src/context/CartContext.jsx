import { createContext, useReducer, useEffect, useCallback } from "react";

export const CartContext = createContext();

function cartReducer(state, action) {
  const count = state.items[action.id] || 0;

  switch (action.type) {
    case "increase":
      return { ...state, items: { ...state.items, [action.id]: count + 1 } };
    case "decrease":
      return {
        ...state,
        items: { ...state.items, [action.id]: Math.max(0, count - 1) },
      };
    case "clear":
      return { ...state, items: {} };
    case "placeOrder":
      return { items: {}, isFirstOrder: false };
    default:
      return state;
  }
}

function getInitialState() {
  return {
    items: {},
    isFirstOrder: localStorage.getItem("hasOrdered") !== "yes",
  };
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, getInitialState);

  useEffect(() => {
    if (!state.isFirstOrder) localStorage.setItem("hasOrdered", "yes");
  }, [state.isFirstOrder]);

  const quantity = Object.values(state.items).reduce((sum, n) => sum + n, 0);

  const changeQuantity = useCallback((id, step) => {
    dispatch({ type: step > 0 ? "increase" : "decrease", id });
  }, []);
  return (
    <CartContext.Provider
      value={{ ...state, quantity, changeQuantity, dispatch }}
    >
      {children}
    </CartContext.Provider>
  );
}
