import React from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = ({ products, limit }) => {
  const items = limit ? products.slice(0, limit) : products;
  

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
