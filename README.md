# LITTLE BLOOM — Premium Kids Wear (Frontend Demo)

*Little Styles, Big Smiles!* A frontend-only demo of a kids' fashion store. It has no backend. All data is mock data, and the cart, wishlist, orders, account and admin changes are kept in the browser's `localStorage`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Stack

React 19 + Vite, Tailwind CSS v4, Motion (Framer Motion), Lenis smooth scroll, React Router, Lucide icons, React Hot Toast. GSAP isn't used because Motion covers every animation in the demo.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: hero, categories, new arrivals, promo banner, shop by age, best sellers, brand story, testimonials, newsletter |
| `/shop` | Listing with filters in the URL (`category`, `gender`, `age`, `size`, `color`, `collection`, `min`, `max`, `stock`, `new`, `q`, `sort`) |
| `/product/:slug` | Product details: gallery and zoom, colour and size (both required), size guide, pincode check, related and recently viewed products |
| `/cart`, `/wishlist`, `/checkout`, `/order-success/:id` | Shopping flow |
| `/login`, `/register`, `/forgot-password`, `/account` | Mock authentication and account dashboard |
| `/about` | Brand story, shipping and returns |
| `/admin/*` | Admin panel: dashboard, products, categories, orders, customers, inventory, coupons, banners, reviews, settings |

## Demo notes

- **Coupons:** `WELCOME20` (20% off), `BLOOM10` (10% off orders of ₹1,500 or more), `FLAT300` (₹300 off orders of ₹2,500 or more).
- **Demo login:** any valid email with a password of 6 or more characters works. The login page also has a "Use demo credentials" button. Authentication is mock only and is not secure.
- **Payments:** the demo never asks for or stores card, UPI or bank details. The "Online Payment" option only simulates a payment.
- **Pincode check:** pincodes that start with `9` show as not serviceable. This lets you see that state in the demo.
- **Admin:** changes are saved in this browser only. They aren't synced to a server, and they don't change the storefront catalogue. To restore the defaults, use **Admin → Settings → Reset admin demo data**.
- **Images:** free-to-use stock photography from the Unsplash and Pexels CDNs.
