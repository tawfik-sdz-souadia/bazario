# Changelog

All notable changes to Bazario are documented here.

## [1.0.0] â€” 2024-12-27

### Added
- Full e-commerce storefront: products, categories, cart, checkout, orders
- Session-based cart with CartService
- Wishlist for authenticated users
- Product reviews with star ratings and approval flow
- Coupon / discount code system (percentage & fixed)
- Admin panel: dashboard, products, orders, categories, users
- Authentication: register, login, logout, profile editing
- Role-based access control (customer / admin)
- 30+ feature and unit tests (PHPUnit)
- Responsive design with Tailwind CSS
- Inertia.js SPA routing with React 18
- Laravel 11 backend with Eloquent ORM
- Soft deletes for products
- Low-stock alerts in admin dashboard

### Tech Stack
- Laravel 11, PHP 8.2
- React 18, Inertia.js
- Tailwind CSS 3, @tailwindcss/forms
- Vite 5
- MySQL / SQLite