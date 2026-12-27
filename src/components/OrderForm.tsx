import type { SubmitEvent } from 'react';
import { sendOrder } from '../api/order';
import { useCart } from '../cart/CartContext';
import RequestStatus from './RequestStatus';

export default function OrderForm() {
  const { state, dispatch } = useCart();

  const sending = state.status === 'sending';

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sending || state.items.length === 0) {
      return;
    }

    const form = new FormData(event.currentTarget);

    const phone = String(form.get('phone') ?? '').trim();

    const address = String(form.get('address') ?? '').trim();

    if (!phone || !address) {
      dispatch({
        type: 'orderFailed',
        message: 'Укажите телефон и адрес доставки.',
      });

      return;
    }

    dispatch({ type: 'orderStarted' });

    try {
      await sendOrder({ phone, address }, state.items);

      dispatch({ type: 'orderSucceeded' });
    } catch (error) {
      let message = 'Нет подтверждения заказа. Проверьте соединение.';

      if (error instanceof Error && !(error instanceof TypeError)) {
        message = error.message;
      }

      dispatch({
        type: 'orderFailed',
        message,
      });
    }
  }

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>

      <div className="card mx-auto order-card">
        <form className="card-body" onSubmit={handleSubmit}>
          <fieldset disabled={sending}>
            <div className="form-group">
              <label htmlFor="phone">Телефон</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                className="form-control"
                placeholder="Ваш телефон"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Адрес доставки</label>

              <input
                id="address"
                name="address"
                type="text"
                className="form-control"
                placeholder="Адрес доставки"
                required
              />
            </div>

            <div className="form-group form-check">
              <input id="agreement" type="checkbox" className="form-check-input" required />

              <label htmlFor="agreement" className="form-check-label">
                Согласен с правилами доставки
              </label>
            </div>

            {(sending || state.error) && <RequestStatus error={state.error} />}

            <button type="submit" className="btn btn-outline-secondary">
              {sending ? 'Отправляем…' : 'Оформить'}
            </button>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
