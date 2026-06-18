import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import ProductDetailModal from './components/ProductDetailModal';
import Loader from './components/Loader';
import ErrorState from './components/ErrorState';
import { useProducts } from './hooks/useProducts';
import './App.css';

function App() {
  // Theme state defaulting to dark mode for premium look
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Wishlist state persisted in LocalStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Query and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Sync theme to root element attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  // Fetch catalog data using custom hook
  const { products, categories, loading, error, refetch } = useProducts();

  // Reset favoritesOnly filter if no items remain
  useEffect(() => {
    if (favorites.length === 0 && showFavoritesOnly) {
      setShowFavoritesOnly(false);
    }
  }, [favorites, showFavoritesOnly]);

  // Trigger filtering logic on state changes using useEffect (as required by assessment)
  useEffect(() => {
    let result = [...products];

    // 1. Filter by category
    if (activeCategory) {
      result = result.filter(
        (product) => product.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    // 2. Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((product) =>
        product.title.toLowerCase().includes(query)
      );
    }

    // 3. Filter by favorites only
    if (showFavoritesOnly) {
      result = result.filter((product) => favorites.includes(product.id));
    }

    // 4. Sort products
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    setFilteredProducts(result);
  }, [products, searchQuery, activeCategory, sortBy, showFavoritesOnly, favorites]);

  return (
    <div className="app-container">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
      />

      <main className="main-content">
        {loading ? (
          <>
            <div className="section-header-shimmer shimmer"></div>
            <Loader itemsCount={8} />
          </>
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : (
          <div className="fade-in-content">
            <div className="catalog-header">
              <div className="title-area">
                <h1>
                  {showFavoritesOnly 
                    ? 'Your Wishlist' 
                    : activeCategory 
                      ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
                      : 'Explore Products'}
                </h1>
                <p className="catalog-subtitle">
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>

            <FilterBar
              categories={categories}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            <ProductList
              products={filteredProducts}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onQuickView={setSelectedProduct}
            />
          </div>
        )}
      </main>

      {/* Quick View Details Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isFavorite={favorites.includes(selectedProduct.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}

export default App;
