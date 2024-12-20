# Bazario

A full-featured e-commerce platform built with **Laravel 11**, **React**, **Inertia.js**, and **Tailwind CSS**.

## Tech Stack

| Layer     | Technology                                |
|-----------|-------------------------------------------|
| Backend   | PHP 8.2+, Laravel 11                      |
| Frontend  | React 18, Inertia.js, Tailwind CSS        |
| Build     | Vite, @vitejs/plugin-react                |
| Database  | MySQL / SQLite (via Eloquent ORM)         |
| Auth      | Laravel Breeze (customized)               |

## Features

### Storefront
- Product catalog with search, filtering, and sorting
- Category browsing
- Product detail pages with related products
- Shopping cart (session-based)
- Wishlist (authenticated users)
- Product reviews with star ratings
- Coupon / discount codes

### Checkout & Orders
- Multi-step checkout with address + payment selection
- Cash on delivery, card, and PayPal options
- Order confirmation emails
- Order history and detail pages

### Admin Panel
- Dashboard with revenue, order, and user stats
- Full product CRUD (with soft deletes)
- Order management with status updates
- Category management with inline editing
- Customer list with order counts
- Low-stock alerts

### Auth
- Register / Login / Logout
- Profile editing with password change
- Role-based access (customer / admin)

## Quick Start

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 20+
- npm

### Installation

    git clone https://github.com/YOUR_USERNAME/bazario.git
    cd bazario

    # Install PHP dependencies
    composer install

    # Copy environment file
    cp .env.example .env

    # Generate app key
    php artisan key:generate

    # Configure DB in .env, then:
    php artisan migrate --seed

    # Install and build frontend
    npm install
    npm run dev

    # Start the server
    php artisan serve

Open http://localhost:8000

## Running Tests

    php artisan test
    php artisan test --coverage

## Project Structure

    bazario/
    â”œâ”€â”€ app/
    â”‚   â”œâ”€â”€ Http/Controllers/
    â”‚   â”‚   â”œâ”€â”€ Admin/          # Admin-only controllers
    â”‚   â”‚   â”œâ”€â”€ CartController.php
    â”‚   â”‚   â”œâ”€â”€ CheckoutController.php
    â”‚   â”‚   â”œâ”€â”€ OrderController.php
    â”‚   â”‚   â”œâ”€â”€ ProductController.php
    â”‚   â”‚   â””â”€â”€ ...
    â”‚   â”œâ”€â”€ Models/             # Eloquent models
    â”‚   â”œâ”€â”€ Services/           # CartService
    â”‚   â””â”€â”€ Http/Middleware/
    â”œâ”€â”€ database/
    â”‚   â”œâ”€â”€ migrations/         # All DB migrations
    â”‚   â”œâ”€â”€ factories/          # Model factories
    â”‚   â””â”€â”€ seeders/            # Database seeders
    â”œâ”€â”€ resources/
    â”‚   â”œâ”€â”€ js/
    â”‚   â”‚   â”œâ”€â”€ Components/     # Reusable React components
    â”‚   â”‚   â”œâ”€â”€ Layouts/        # MainLayout, AdminLayout
    â”‚   â”‚   â””â”€â”€ Pages/          # Inertia page components
    â”‚   â””â”€â”€ css/app.css
    â”œâ”€â”€ routes/web.php
    â””â”€â”€ tests/
        â”œâ”€â”€ Feature/            # Feature tests
        â””â”€â”€ Unit/               # Unit tests

## License

MIT