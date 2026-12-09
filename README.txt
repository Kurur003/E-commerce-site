ARVO E-COMMERCE WEBSITE DEMO (redesigned)
=========================================
Open index.html in a browser (or use VS Code Live Server).

Pages: index, shop, sproduct (?id=1..8), blog, about, contact, cart.

Features
- Modern responsive design, mobile slide-out menu with overlay (Esc closes)
- Shop: category filter, search, sort (synced to the URL, e.g. shop.html?cat=shirt)
- Product page: size picker (required), quantity stepper, related products
- Cart: per-size lines, +/- quantity, remove, free-shipping progress bar
- Coupon ARVO10 = 10% off (persisted); shipping $6 under $100
- Demo checkout: order confirmation, clears the cart
- Contact + newsletter forms with email validation
- Cart saved in localStorage; images fall back to a placeholder if offline

Product photos load from Unsplash (internet needed). No real payments are taken.
