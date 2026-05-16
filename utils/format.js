/**
 * Format price to Pakistani Rupees
 * @param {number} price - Price value
 * @returns {string} Formatted price string
 */
export const formatPrice = (price) => `₨ ${price.toLocaleString()}`;

/**
 * Sort products based on selected sort option
 * @param {Array} products - Array of products to sort
 * @param {string} sortBy - Sort option (popular, price-asc, price-desc, rating, newest)
 * @returns {Array} Sorted products
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  
  if (sortBy === "price-asc") {
    return sorted.sort((a, b) => a.price - b.price);
  }
  if (sortBy === "price-desc") {
    return sorted.sort((a, b) => b.price - a.price);
  }
  if (sortBy === "rating") {
    return sorted.sort((a, b) => b.rating - a.rating);
  }
  if (sortBy === "newest") {
    return sorted.sort((a, b) => b.id - a.id);
  }
  // Default: popular (by reviews)
  return sorted.sort((a, b) => b.reviews - a.reviews);
};

/**
 * Filter products based on criteria
 * @param {Array} products - Array of products to filter
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered products
 */
export const filterProducts = (
  products,
  { category = "all", priceRange = [0, 80000], searchQuery = "" }
) => {
  return products.filter((product) => {
    if (category !== "all" && product.category !== category) {
      return false;
    }
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !product.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
};

/**
 * Calculate discount percentage
 * @param {number} originalPrice - Original price
 * @param {number} salePrice - Sale price
 * @returns {number} Discount percentage
 */
export const calculateDiscount = (originalPrice, salePrice) => {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

/**
 * Round rating to nearest half
 * @param {number} rating - Rating value
 * @returns {number} Rounded rating
 */
export const roundRating = (rating) => {
  return Math.round(rating * 2) / 2;
};
