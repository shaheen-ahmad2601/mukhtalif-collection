# Mukhtalif Clothing - Project Structure

This document explains the organized structure of the e-commerce data from the mukhtalif collection.

## 📁 Folder Structure

```
my-app/
├── data/                          # E-commerce data files
│   ├── products.js               # All product data (20 items)
│   ├── categories.js             # Product categories (6 categories)
│   ├── testimonials.js           # Customer testimonials (4 reviews)
│   └── index.js                  # Barrel export for easy imports
│
├── constants/                     # Application constants
│   └── colors.js                 # Color scheme for light/dark modes
│
├── utils/                        # Utility functions
│   ├── format.js                 # Price formatting and sorting utilities
│   ├── cart.js                   # Shopping cart utilities
│   └── index.js                  # Barrel export
│
├── components/                   # Reusable React components
│   └── ui/                       # UI components
│       ├── Stars.jsx             # Star rating component
│       ├── Badge.jsx             # Product badge component
│       └── index.js              # Barrel export
│
└── app/                          # Next.js app directory
    ├── globals.css
    ├── layout.js
    └── page.js
```

## 📊 Data Files

### `data/products.js`
Contains 20 carefully curated fashion products with:
- Product metadata (id, name, category, price, discount)
- Ratings and reviews
- Available sizes and colors
- Fabric details and sleeve types
- Product images and descriptions
- Tags and badges (New, Sale, Bestseller, Luxury)
- Stock status

**Categories included:**
- Casual Wear (5 products)
- Party Wear (4 products)
- Ethnic Wear (3 products)
- Luxury (3 products)
- Summer Collection (3 products)
- Wedding Collection (2 products)

**Example product structure:**
```javascript
{
  id: 1,
  name: "Ivory Chiffon Dreamer",
  category: "luxury",
  price: 8900,
  originalPrice: 12000,
  discount: 26,
  rating: 4.8,
  reviews: 142,
  badge: "Bestseller",
  sizes: ["XS", "S", "M", "L", "XL"],
  colors: ["ivory", "dusty-rose", "sage"],
  fabric: "Pure Chiffon",
  sleeve: "Sleeveless",
  stock: true,
  images: [...],
  description: "...",
  tags: ["new", "flowy"]
}
```

### `data/categories.js`
Contains 6 product categories with:
- Category ID and label
- Product count
- Accent color
- Icon emoji
- Category image

### `data/testimonials.js`
Contains 4 customer testimonials with:
- Customer name and location
- Rating (all 5 stars)
- Review text
- Avatar initials

## 🎨 Constants

### `constants/colors.js`
Defines the entire color scheme:

**Light Mode Colors:**
- Background: `#faf9f7` (off-white)
- Surface: `#ffffff` (white)
- Text: `#1a1614` (dark brown)
- Text Muted: `#6b5f57` (light brown)
- Border: `#e8e0d4` (light beige)

**Dark Mode Colors:**
- Background: `#0e0e0e` (black)
- Surface: `#1a1a1a` (dark)
- Text: `#f0ece4` (off-white)
- Text Muted: `#9a9089` (gray)
- Border: `#2d2823` (dark gray)

**Accent Colors:**
- Gold: `#c9a96e` (primary accent)
- Rose: `#c084a0` (secondary accent)
- Teal: `#7dbdaa` (tertiary accent)
- Purple: `#9b8bb4` (luxury accent)

## 🛠 Utility Functions

### `utils/format.js`

| Function | Purpose |
|----------|---------|
| `formatPrice(price)` | Format price to Pakistani Rupees format |
| `sortProducts(products, sortBy)` | Sort products by popularity, price, rating, or newest |
| `filterProducts(products, filters)` | Filter by category, price range, and search query |
| `calculateDiscount(originalPrice, salePrice)` | Calculate discount percentage |
| `roundRating(rating)` | Round rating to nearest half |

### `utils/cart.js`

| Function | Purpose |
|----------|---------|
| `calculateCartTotal(cart)` | Calculate total price of all items in cart |
| `calculateCartCount(cart)` | Get total quantity of items in cart |
| `findCartItem(cart, productId, size)` | Check if item exists in cart |
| `isInWishlist(wishlist, productId)` | Check if product is in wishlist |
| `getProductOptions(product)` | Get available sizes and colors |

## 🧩 UI Components

### `components/ui/Stars.jsx`
Renders a 5-star rating display with optional custom size.

**Props:**
- `rating` (number): Rating value 0-5
- `size` (number): Star size in pixels (default: 14)

**Usage:**
```jsx
<Stars rating={4.8} size={16} />
```

### `components/ui/Badge.jsx`
Renders a colored badge for product labels.

**Props:**
- `label` (string): Badge text ("New", "Sale", "Bestseller", "Luxury")

**Usage:**
```jsx
<Badge label="Bestseller" />
```

## 📥 How to Use

### Import Data
```javascript
// Single import
import { PRODUCTS } from '@/data/products';

// Or barrel import
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from '@/data';
```

### Import Utilities
```javascript
// Single import
import { formatPrice } from '@/utils/format';

// Or barrel import
import { formatPrice, filterProducts, sortProducts } from '@/utils';
```

### Import Components
```javascript
// Single import
import Stars from '@/components/ui/Stars';
import Badge from '@/components/ui/Badge';

// Or barrel import
import { Stars, Badge } from '@/components/ui';
```

### Import Constants
```javascript
import { COLORS, ACCENT_COLORS, BADGE_COLORS } from '@/constants/colors';

// Usage in styling
const bgColor = darkMode ? COLORS.dark.bg : COLORS.light.bg;
```

## 💰 Price Information

- **Price Range:** ₨3,100 - ₨55,000
- **Average Product Price:** ~₨12,000
- **Discount Range:** 0% - 27%
- **Average Discount:** ~20% on sale items

## ⭐ Rating & Reviews

- **Average Rating:** 4.7 out of 5
- **Total Reviews:** 3,500+
- **Best Rated:** Pearl Embellished Lehenga (5.0 stars)
- **Most Reviewed:** Café Terrace Sundress (441 reviews)

## 📱 Responsive Design

The structure supports:
- Mobile-first design
- Light/Dark mode theming
- Accessibility features (Stars component uses proper SVG)
- Customizable component sizes

## 🎯 Next Steps

1. Create product listing page using `PRODUCTS`
2. Build product detail page with images, sizes, colors
3. Implement shopping cart using `cart.js` utilities
4. Add wishlist functionality using `isInWishlist` utility
5. Create category filter using `CATEGORIES`
6. Display testimonials on homepage
7. Apply theme colors using `COLORS` constant

## 📦 Dependencies

This structure is compatible with:
- Next.js 13+ (App Router)
- React 18+
- No external UI libraries required (components built from scratch)

---

**Version:** 1.0  
**Last Updated:** 2024  
**Brand:** Mukhtalif Collection - Luxury Fashion
