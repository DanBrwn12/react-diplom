import type { Product } from '../types';
import { useGet } from '../hooks/useGet';
import ProductCard from './ProductCard';
import RequestStatus from './RequestStatus';

export default function TopSales() {
  const { data, error, retry } = useGet<Product[]>('top-sales');

  if (data?.length === 0) {
    return null;
  }

  return (
    <section className="top-sales">
      <h2 className="text-center">Хиты продаж!</h2>

      {data ? (
        <div className="row">
          {data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <RequestStatus error={error} onRetry={retry} />
      )}
    </section>
  );
}
