/**
 * Cart utility functions
 */

/**
 * Calculate cart total
 * @param {Array} cart - Array of cart items
 * @returns {number} Total price
 */
export const calculateCartTotal = (cart) => {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
};

/**
 * Calculate cart item count
 * @param {Array} cart - Array of cart items
 * @returns {number} Total quantity of items
 */
export const calculateCartCount = (cart) => {
  return cart.reduce((sum, item) => sum + item.qty, 0);
};

/**
 * Check if product exists in cart
 * @param {Array} cart - Array of cart items
 * @param {number} productId - Product ID
 * @param {string} size - Product size
 * @returns {object|null} Existing cart item or null
 */
export const findCartItem = (cart, productId, size) => {
  return cart.find((item) => item.id === productId && item.size === size);
};

/**
 * Check if product exists in wishlist
 * @param {Array} wishlist - Array of wishlist items
 * @param {number} productId - Product ID
 * @returns {boolean} True if exists
 */
export const isInWishlist = (wishlist, productId) => {
  return wishlist.some((item) => item.id === productId);
};

/**
 * Get available sizes and colors for a product
 * @param {object} product - Product object
 * @returns {object} Available sizes and colors
 */
export const getProductOptions = (product) => {
  return {
    sizes: product.sizes || [],
    colors: product.colors || [],
  };
};
