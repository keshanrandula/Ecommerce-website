# Wireframes & UI Flow

This document details the layout structure and user flow for key views across the application.

---

## 1. Site Layout Overview

```
+---------------------------------------------------------------+
| [Logo]   [Search Bar                    ]  [Cart (0)] [Login] |
+---------------------------------------------------------------+
| [Categories: Electronics | Fashion | Home | Deals           ] |
+---------------------------------------------------------------+
|                                                               |
|                        Hero Banner / Carousel                 |
|                                                               |
+---------------------------------------------------------------+
| Featured Products Grid                                        |
| +-----------+  +-----------+  +-----------+  +-----------+    |
| |  Product  |  |  Product  |  |  Product  |  |  Product  |    |
| |   Card    |  |   Card    |  |   Card    |  |   Card    |    |
| +-----------+  +-----------+  +-----------+  +-----------+    |
+---------------------------------------------------------------+
| Footer (Links, Social, Newsletter, Policies)                  |
+---------------------------------------------------------------+
```

---

## 2. Key Screen Wireframes

### A. Product Listing & Filter View
- **Left Sidebar:** Categories, Price Range Slider, Brand Filters, Rating Filter.
- **Main Area:** Sort dropdown (Price: Low to High, High to Low, Newest), responsive product card grid with pagination/infinite scroll.

### B. Product Detail View
- **Left Column:** Image gallery with thumbnails.
- **Right Column:** Product title, rating/reviews summary, price, stock availability, quantity selector, "Add to Cart", and "Buy Now" buttons.
- **Bottom Tabs:** Detailed specifications, customer reviews.

### C. Cart & Checkout View
- **Cart:** Item list with thumbnail, title, price, quantity increment/decrement, subtotal, and summary card with "Proceed to Checkout".
- **Checkout Steps:** 
  1. Shipping Address form
  2. Payment method selection
  3. Order summary & place order button
