import React from 'react';
import ProductCard from './ProductCard';
import { Archive } from 'lucide-react';
import './ProductList.css';

/**
 * Grid component that renders cards or fallback empty state.
 */
export const ProductList = ({ products, favorites, onToggleFavorite, onQuickView }) => {
  if (products.length === 0) {
    return (
      <div className="empty-results glass animate-slide-up">
        <div className="empty-icon-wrapper">
          <Archive size={40} />
        </div>
        <h3 className="empty-title">No matches found</h3>
        <p className="empty-msg">Try resetting filters, adjusting keywords, or checking your wishlist toggle.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductList;
