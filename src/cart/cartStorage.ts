import type { CartItem } from '../types';

const CART_KEY = 'react-diplom:cart';

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  if (!('id' in value) || typeof value.id !== 'number') {
    return false;
  }

  if (!('title' in value) || typeof value.title !== 'string') {
    return false;
  }

  if (!('size' in value) || typeof value.size !== 'string') {
    return false;
  }

  if (!('price' in value) || typeof value.price !== 'number') {
    return false;
  }

  if (!('count' in value) || typeof value.count !== 'number') {
    return false;
  }

  return (
    Number.isInteger(value.id) &&
    value.size.length > 0 &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    Number.isInteger(value.count) &&
    value.count > 0
  );
}

export function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_KEY);

    if (!saved) {
      return [];
    }

    const data: unknown = JSON.parse(saved);

    if (!Array.isArray(data)) {
      return [];
    }

    return data.filter(isCartItem);
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  if (items.length === 0) {
    localStorage.removeItem(CART_KEY);
  } else {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }
}
