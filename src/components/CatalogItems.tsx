import { useState } from 'react';
import type { Product } from '../types';
import { itemsPath, PAGE_SIZE } from '../api/shop';
import { useGet } from '../hooks/useGet';
import ProductCard from './ProductCard';
import RequestStatus from './RequestStatus';

interface CatalogItemsProps {
  filters: string;
}

export default function CatalogItems({ filters }: CatalogItemsProps) {
  const [previousItems, setPreviousItems] = useState<Product[]>([]);

  const path = itemsPath(filters, previousItems.length);

  const { data, loading, error, retry } = useGet<Product[]>(path);

  const items = [...previousItems, ...(data ?? [])];

  const showMore = data?.length === PAGE_SIZE || (loading && previousItems.length > 0);

  return (
    <>
      <div className="row">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {data === null && <RequestStatus error={error} onRetry={retry} />}

      {data && items.length === 0 && <p className="text-center">Товары не найдены.</p>}

      {showMore && (
        <div className="text-center">
          <button
            type="button"
            className="btn btn-outline-primary"
            disabled={loading}
            onClick={() => setPreviousItems(items)}
          >
            Загрузить ещё
          </button>
        </div>
      )}
    </>
  );
}
