import React from 'react';
import { Star, Heart, Eye } from 'lucide-react';
import './ProductCard.css';

/**
 * Reusable card to display a single product.
 * Features rating rendering, wishlist actions, hover actions, and detail triggers.
 */
export const ProductCard = ({ product, isFavorite, onToggleFavorite, onQuickView }) => {
  const { id, title, price, category, image, rating } = product;
  
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  const renderStars = (rate) => {
    const stars = [];
    const roundedRate = Math.round(rate || 0);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={14} 
          className={i <= roundedRate ? 'card-star-icon filled' : 'card-star-icon empty'} 
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-card glass scale-hover">
      <div className="card-image-wrapper">
        <div className="card-image-bg">
          <img src={image} alt={title} className="card-image" loading="lazy" />
        </div>
        <div className="card-overlay">
          <button 
            className="btn-overlay-action view-btn"
            onClick={() => onQuickView(product)}
            title="Quick View"
          >
            <Eye size={18} />
          </button>
        </div>
        <button 
          className={`btn-fav-card ${isFavorite ? 'favorite' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(id);
          }}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Heart size={16} className={isFavorite ? 'filled-heart' : ''} />
        </button>
      </div>

      <div className="card-info">
        <span className="card-category">{category}</span>
        <h3 className="card-title" title={title}>
          {title}
        </h3>
        
        <div className="card-meta">
          <div className="card-rating">
            <span className="stars-wrapper">{renderStars(rating?.rate)}</span>
            <span className="rating-count">({rating?.count || 0})</span>
          </div>
        </div>

        <div className="card-footer">
          <span className="card-price">{formattedPrice}</span>
          <button 
            className="btn btn-secondary btn-sm card-btn-view"
            onClick={() => onQuickView(product)}
          >
            View Specs
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
