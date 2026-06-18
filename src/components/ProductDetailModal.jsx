import React, { useEffect } from 'react';
import { X, Star, Heart } from 'lucide-react';
import './ProductDetailModal.css';

/**
 * Detail view Modal for quick view inspects.
 * Controls scrolling, overlay clicks, and allows managing wishlist from details.
 */
export const ProductDetailModal = ({ product, onClose, isFavorite, onToggleFavorite }) => {
  useEffect(() => {
    // Disable body scrolling when details modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!product) return null;

  const { id, title, price, description, category, image, rating } = product;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  const roundedRate = Math.round(rating?.rate || 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close-modal" onClick={onClose} title="Close Modal">
          <X size={22} />
        </button>
        
        <div className="modal-grid">
          <div className="modal-image-panel">
            <div className="modal-image-inner">
              <img src={image} alt={title} className="modal-image" />
            </div>
          </div>
          
          <div className="modal-info-panel">
            <span className="modal-category-badge">{category}</span>
            <h2 className="modal-title">{title}</h2>
            
            <div className="modal-rating-row">
              <div className="modal-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i + 1 <= roundedRate ? 'modal-star-icon filled' : 'modal-star-icon empty'}
                  />
                ))}
              </div>
              <span className="modal-rating-text">
                {rating?.rate} ({rating?.count} customer reviews)
              </span>
            </div>
            
            <div className="modal-divider"></div>
            
            <div className="modal-description-wrapper">
              <h3>Description</h3>
              <p className="modal-description">{description}</p>
            </div>
            
            <div className="modal-divider"></div>
            
            <div className="modal-footer-row">
              <div className="modal-price-wrapper">
                <span className="modal-price-label">Total Price</span>
                <span className="modal-price-value">{formattedPrice}</span>
              </div>
              
              <div className="modal-actions">
                <button
                  className={`btn ${isFavorite ? 'btn-fav-active' : 'btn-fav-inactive'}`}
                  onClick={() => onToggleFavorite(id)}
                >
                  <Heart size={18} className={isFavorite ? 'filled-heart' : ''} />
                  {isFavorite ? 'Favorited' : 'Add to Favorites'}
                </button>
                
                <button className="btn btn-secondary" onClick={onClose}>
                  Close Specs
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
