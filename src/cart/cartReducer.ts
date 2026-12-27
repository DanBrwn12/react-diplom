import type { CartItem } from '../types';

export interface CartState {
  items: CartItem[];
  status: 'idle' | 'sending' | 'success' | 'error';
  error: string;
  storageError: boolean;
}

export type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'remove'; item: CartItem }
  | { type: 'cartClosed' }
  | { type: 'storageFailed' }
  | { type: 'orderStarted' }
  | { type: 'orderSucceeded' }
  | { type: 'orderFailed'; message: string };

export function createCart(items: CartItem[]): CartState {
  return {
    items,
    status: 'idle',
    error: '',
    storageError: false,
  };
}

function samePosition(a: CartItem, b: CartItem): boolean {
  return a.id === b.id && a.size === b.size;
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      if (state.status === 'sending') {
        return state;
      }

      const added = action.item;

      const exists = state.items.some((item) => samePosition(item, added));

      if (!exists) {
        return createCart([...state.items, added]);
      }

      const items = state.items.map((item) => {
        if (!samePosition(item, added)) {
          return item;
        }

        return {
          ...item,
          count: item.count + added.count,
        };
      });

      return createCart(items);
    }

    case 'remove': {
      if (state.status === 'sending') {
        return state;
      }

      const items = state.items.filter((item) => !samePosition(item, action.item));

      return createCart(items);
    }

    case 'cartClosed':
      if (state.status === 'idle' || state.status === 'sending') {
        return state;
      }

      return {
        ...state,
        status: 'idle',
        error: '',
      };

    case 'storageFailed':
      return {
        ...state,
        storageError: true,
      };

    case 'orderStarted':
      return {
        ...state,
        status: 'sending',
        error: '',
      };

    case 'orderSucceeded':
      return {
        ...createCart([]),
        status: 'success',
      };

    case 'orderFailed':
      return {
        ...state,
        status: 'error',
        error: action.message,
      };
  }
}
