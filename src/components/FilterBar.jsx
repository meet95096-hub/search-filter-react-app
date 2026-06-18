import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import './FilterBar.css';

/**
 * Filter and sorting bar.
 * Toggles categories dynamically and sorts list items.
 */
export const FilterBar = ({ 
  categories, 
  activeCategory, 
  setActiveCategory, 
  sortBy, 
  setSortBy 
}) => {
  return (
    <div className="filter-bar-container">
      <div className="category-scroll-container">
        <div className="category-list">
          <button
            className={`category-pill ${activeCategory === '' ? 'active' : ''}`}
            onClick={() => setActiveCategory('')}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`category-pill ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="sort-wrapper glass">
        <SlidersHorizontal size={16} className="sort-icon" />
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="default">Sort: Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: Highest First</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
