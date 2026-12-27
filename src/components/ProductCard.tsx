import { Link } from 'react-router';
import type { Product } from '../types';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="col-12 col-sm-6 col-lg-4 mb-3">
      <article className="card h-100">
        <ProductImage product={product} />

        <div className="card-body d-flex flex-column align-items-start">
          <p className="card-text">{product.title}</p>

          <p className="card-text mt-auto">{product.price.toLocaleString('ru-RU')} руб.</p>

          <Link className="btn btn-outline-primary" to={`/catalog/${product.id}.html`}>
            Заказать
          </Link>
        </div>
      </article>
    </div>
  );
}
