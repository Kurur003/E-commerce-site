# ARVO — E-Commerce Website

A modern, responsive fashion e-commerce website built with **HTML, CSS and JavaScript**. ARVO provides a clean shopping experience with product browsing, product details, size selection, a persistent shopping cart and a demo checkout flow.

> **Note:** This is a front-end demo project. It does not process real payments.

## Preview

### Home Page
The landing page highlights the seasonal collection, promotional offers and shopping navigation.

![ARVO Home Page](assets/home.webp)

### Product Details
The product page presents product information, ratings, pricing, size selection and quantity controls.

![ARVO Product Details Page](assets/product-details.webp)

### Shopping Cart
The cart provides an order summary, coupon entry, shipping information, quantity controls and a demo checkout option.

![ARVO Shopping Cart](assets/shopping-cart.webp)

## Features

- **Responsive layout** designed for desktop and mobile screens.
- **Product browsing** with category filtering, search and sorting.
- **Product details** with size selection, quantity controls and related products.
- **Shopping cart** with per-size cart items, quantity updates and item removal.
- **Cart persistence** using browser `localStorage`.
- **Coupon support:** apply `ARVO10` for a 10% discount.
- **Shipping calculation:** $6 shipping for orders below $100, with free shipping at $100 and above.
- **Free-shipping progress indicator** in the cart.
- **Demo checkout** with an order confirmation and cart reset.
- **Mobile navigation** with a slide-out menu and overlay.
- **Contact and newsletter forms** with email validation.
- **Image fallback** when product images cannot be loaded.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling, layout and responsive design |
| JavaScript | Interactions, filtering, cart and checkout logic |
| LocalStorage | Saving cart data in the browser |
| Unsplash | External product photography |

## Project Structure

```text
E-commerce-site/
├── index.html          # Home page
├── shop.html           # Product listing and shopping page
├── sproduct.html       # Individual product details
├── cart.html           # Shopping cart and order summary
├── blog.html           # Blog page
├── about.html          # About page
├── contact.html        # Contact page
├── style.css           # Main stylesheet
├── script.js           # Website functionality
├── logo.svg            # Main logo
├── logo-light.svg      # Light logo
├── logo-mark.svg       # Logo mark
├── assets/
│   ├── home.webp
│   ├── product-details.webp
│   └── shopping-cart.webp
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Kurur003/E-commerce-site.git
```

### 2. Open the project

```bash
cd E-commerce-site
```

### 3. Run the website

Open `index.html` in your browser, or use the **Live Server** extension in Visual Studio Code for local development.

No package installation or build process is required for the basic front-end demo.

## Pages

| Page | Description |
|---|---|
| Home | Promotional landing page and featured collection |
| Shop | Product catalogue with filtering, search and sorting |
| Product | Product information, size selection and quantity |
| Cart | Cart management, coupons and order summary |
| Blog | Blog content |
| About | Information about ARVO |
| Contact | Contact and newsletter forms |

## Demo Information

- **Coupon code:** `ARVO10`
- **Discount:** 10%
- **Shipping:** $6 for orders below $100
- **Free shipping:** Orders of $100 or more
- **Checkout:** Demonstration only; no real payment is collected.
- **Product images:** Loaded from Unsplash, so an internet connection may be required.

## Future Improvements

- Integrate a backend for product and order management.
- Add user registration and login.
- Connect a database for product and customer information.
- Integrate a secure payment gateway.
- Add order tracking and purchase history.
- Improve accessibility and add more product categories.

## Author

**Kurur003**

GitHub Repository: [E-commerce-site](https://github.com/Kurur003/E-commerce-site)

---

*ARVO — Everyday style, made simple.*
