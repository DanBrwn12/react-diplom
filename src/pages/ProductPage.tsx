import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import type { ProductDetails } from '../types';
import { useCart } from '../cart/CartContext';
import { useGet } from '../hooks/useGet';
import ProductImage from '../components/ProductImage';
import RequestStatus from '../components/RequestStatus';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const { file } = useParams();

  const match = file?.match(/^(\d+)\.html$/);

  if (!match) {
    return <NotFoundPage />;
  }

  const id = match[1];

  return <ProductInfo key={id} id={id} />;
}

interface ProductInfoProps {
  id: string;
}

function ProductInfo({ id }: ProductInfoProps) {
  const navigate = useNavigate();

  const { state, dispatch } = useCart();

  const { data: product, error, retry } = useGet<ProductDetails>(`items/${id}`);

  const [selectedSize, setSelectedSize] = useState('');
  const [count, setCount] = useState(1);

  if (!product) {
    return <RequestStatus error={error} onRetry={retry} />;
  }

  const sizes = (product.sizes ?? []).filter((item) => item.available);

  const canAdd = selectedSize !== '' && state.status !== 'sending';

  const handleAdd = () => {
    if (!canAdd) {
      return;
    }

    const item = {
      id: product.id,
      title: product.title,
      size: selectedSize,
      price: product.price,
      count,
    };

    dispatch({ type: 'add', item });

    navigate('/cart.html');
  };

  return (
    <section className="catalog-item">
      <h2 className="text-center">{product.title}</h2>

      <div className="row">
        <div className="col-md-5">
          <ProductImage product={product} />
        </div>

        <div className="col-md-7">
          <table className="table table-bordered">
            <tbody>
              <tr>
                <td>Артикул</td>
                <td>{product.sku}</td>
              </tr>

              <tr>
                <td>Производитель</td>
                <td>{product.manufacturer}</td>
              </tr>

              <tr>
                <td>Цвет</td>
                <td>{product.color}</td>
              </tr>

              <tr>
                <td>Материалы</td>
                <td>{product.material}</td>
              </tr>

              <tr>
                <td>Сезон</td>
                <td>{product.season}</td>
              </tr>

              <tr>
                <td>Повод</td>
                <td>{product.reason}</td>
              </tr>
            </tbody>
          </table>

          {sizes.length === 0 ? (
            <p className="text-center">Нет в наличии.</p>
          ) : (
            <div className="text-center">
              <p>
                Размеры в наличии:{' '}
                {sizes.map(({ size }) => (
                  <button
                    key={size}
                    type="button"
                    className={
                      selectedSize === size ? 'catalog-item-size selected' : 'catalog-item-size'
                    }
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </p>

              <p>
                Количество:
                <span className="btn-group btn-group-sm pl-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={count === 1}
                    onClick={() => setCount(count - 1)}
                  >
                    −
                  </button>

                  <span className="btn btn-outline-primary">{count}</span>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={count === 10}
                    onClick={() => setCount(count + 1)}
                  >
                    +
                  </button>
                </span>
              </p>

              <button
                type="button"
                className="btn btn-danger btn-block btn-lg"
                disabled={!canAdd}
                onClick={handleAdd}
              >
                В корзину
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
