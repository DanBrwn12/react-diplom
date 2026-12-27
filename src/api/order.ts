import type { CartItem, OrderOwner } from '../types';

export async function sendOrder(owner: OrderOwner, cart: CartItem[]): Promise<void> {
  const items = cart.map((item) => ({
    id: item.id,
    price: item.price,
    count: item.count,
  }));

  const response = await fetch(`${import.meta.env.VITE_API_URL}/order`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({ owner, items }),
  });

  if (!response.ok) {
    throw new Error(`Не удалось оформить заказ. Код ответа сервера — ${response.status}.`);
  }
}
