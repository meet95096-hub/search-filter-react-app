import React, { useRef, useEffect } from 'react';
import { ShoppingBag, Sun, Moon, Heart, Search } from 'lucide-react';
import './Header.css';

/**
 * Premium glassmorphic header component.
 * Integrates search input, favorite filters, and dark mode toggling.
 */
export const Header = ({ 
  searchQuery, 
  setSearchQuery, 
  theme, 
  toggleTheme, 
  favoritesCount,
  showFavoritesOnly,
  setShowFavoritesOnly
}) => {
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <header className="header glass">
      <div className="header-container">
        <div className="logo" onClick={() => setShowFavoritesOnly(false)}>
          <ShoppingBag className="logo-icon" size={26} />
          <span className="logo-text">AURA<span>STORE</span></span>
        </div>
        
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={18} />
          <input
            ref={searchInputRef}
            type="text"
            className="search-input"
            placeholder="Search products by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="header-actions">
          <button 
            className={`btn-fav ${showFavoritesOnly ? 'active' : ''}`}
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            title={showFavoritesOnly ? "Show All Products" : "Show Favorites Only"}
          >
            <Heart size={20} className={favoritesCount > 0 ? 'filled-heart' : ''} />
            {favoritesCount > 0 && <span className="fav-badge">{favoritesCount}</span>}
          </button>
          
          <button className="btn-theme" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
