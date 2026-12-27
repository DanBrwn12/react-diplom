import { useEffect, useReducer, type ReactNode } from 'react';
import { CartContext } from './CartContext';
import { cartReducer, createCart } from './cartReducer';
import { loadCart, saveCart } from './cartStorage';

interface CartProviderProps {
  children: ReactNode;
}

function initCart() {
  return createCart(loadCart());
}

export default function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initCart);

  useEffect(() => {
    try {
      saveCart(state.items);
    } catch {
      dispatch({ type: 'storageFailed' });
    }
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {state.storageError && (
        <div className="alert alert-warning text-center" role="alert">
          Не удалось сохранить изменения корзины в браузере.
        </div>
      )}

      {children}
    </CartContext.Provider>
  );
}
