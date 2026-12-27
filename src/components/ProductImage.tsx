import { useState } from 'react';
import type { Product } from '../types.ts';

interface ProductImageProps {
  product: Product;
}

export default function ProductImage({ product }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  const src = product.images[0];

  if (!src || failed) {
    return <div className="product-image image-placeholder">Фото недоступно</div>;
  }

  return (
    <img className="product-image" src={src} alt={product.title} onError={() => setFailed(true)} />
  );
}
