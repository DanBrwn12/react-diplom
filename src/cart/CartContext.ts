import { createContext, useContext, type Dispatch } from 'react';
import type { CartAction, CartState } from './cartReducer';

interface CartContextValue {
  state: CartState;
  dispatch: Dispatch<CartAction>;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const cart = useContext(CartContext);

  if (cart === null) {
    throw new Error('useCart нужно вызывать внутри CartProvider.');
  }

  return cart;
}
