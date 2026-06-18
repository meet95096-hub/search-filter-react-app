import React from 'react';
import './Loader.css';

/**
 * Skeleton Loader representing loading product cards.
 * Provides smooth animated placeholders to mimic actual catalog cards.
 */
export const Loader = ({ itemsCount = 8 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: itemsCount }).map((_, index) => (
        <div key={index} className="skeleton-card glass">
          <div className="skeleton-image shimmer"></div>
          <div className="skeleton-info">
            <div className="skeleton-badge shimmer"></div>
            <div className="skeleton-title shimmer"></div>
            <div className="skeleton-rating shimmer"></div>
            <div className="skeleton-footer">
              <div className="skeleton-price shimmer"></div>
              <div className="skeleton-btn shimmer"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Loader;
