import { useState, useEffect, useCallback } from 'react';
import { fetchProducts, fetchCategories } from '../services/api';

/**
 * Custom hook to fetch and manage product and category data.
 * Handles loading, error states, and exposes a refetch action.
 */
export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch both products and categories concurrently
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error('Error fetching catalog data:', err);
      setError(err.message || 'Something went wrong while fetching data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    products,
    categories,
    loading,
    error,
    refetch: loadData,
  };
};
