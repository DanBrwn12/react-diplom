import { useEffect } from 'react';
import { Link } from 'react-router';
import { useCart } from '../cart/CartContext';
import OrderForm from '../components/OrderForm';

function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

export default function CartPage() {
  const { state, dispatch } = useCart();

  const { items, status } = state;

  useEffect(() => {
    return () => {
      dispatch({ type: 'cartClosed' });
    };
  }, [dispatch]);

  if (items.length === 0) {
    return (
      <section className="cart text-center">
        <h2>Корзина</h2>

        {status === 'success' ? (
          <p className="alert alert-success" role="status">
            Заказ успешно оформлен!
          </p>
        ) : (
          <p>Корзина пуста.</p>
        )}

        <Link to="/catalog.html" className="btn btn-outline-primary">
          Перейти в каталог
        </Link>
      </section>
    );
  }

  const total = items.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <>
      <section className="cart">
        <h2 className="text-center">Корзина</h2>

        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Название</th>
                <th scope="col">Размер</th>
                <th scope="col">Кол-во</th>
                <th scope="col">Стоимость</th>
                <th scope="col">Итого</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={`${item.id}-${item.size}`}>
                  <th scope="row">{index + 1}</th>

                  <td>
                    <Link to={`/catalog/${item.id}.html`}>{item.title}</Link>
                  </td>

                  <td data-label="Размер">{item.size}</td>

                  <td data-label="Количество">{item.count}</td>

                  <td data-label="Стоимость">{formatPrice(item.price)}</td>

                  <td data-label="Итого">{formatPrice(item.price * item.count)}</td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      disabled={status === 'sending'}
                      onClick={() => dispatch({ type: 'remove', item })}
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan={5} className="text-right">
                  Общая стоимость
                </td>

                <td colSpan={2}>{formatPrice(total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <OrderForm />
    </>
  );
}
