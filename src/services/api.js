const BASE_URL = 'https://fakestoreapi.com';

/**
 * Fetches all products from the API.
 * @returns {Promise<Array>} A promise that resolves to the array of products.
 */
export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

/**
 * Fetches all categories from the API.
 * @returns {Promise<Array>} A promise that resolves to the array of category strings.
 */
export const fetchCategories = async () => {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
  }
  return response.json();
};
