<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboard;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public
Route::get('/', fn() => Inertia::render('Home'))->name('home');
Route::resource('products', ProductController::class)->only(['index', 'show']);
Route::resource('categories', CategoryController::class)->only(['index', 'show']);

// Cart
Route::prefix('cart')->name('cart.')->group(function () {
    Route::get('/',       [CartController::class, 'index'])->name('index');
    Route::post('/',      [CartController::class, 'add'])->name('add');
    Route::patch('/{id}', [CartController::class, 'update'])->name('update');
    Route::delete('/{id}',[CartController::class, 'remove'])->name('remove');
    Route::delete('/',    [CartController::class, 'clear'])->name('clear');
});

// Auth required
Route::middleware('auth')->group(function () {
    Route::get('/checkout',        [CheckoutController::class, 'index'])->name('checkout.index');
    Route::post('/checkout',       [CheckoutController::class, 'store'])->name('checkout.store');
    Route::get('/checkout/success',[CheckoutController::class, 'success'])->name('checkout.success');

    Route::prefix('orders')->name('orders.')->group(function () {
        Route::get('/',      [OrderController::class, 'index'])->name('index');
        Route::get('/{order}',[OrderController::class, 'show'])->name('show');
    });

    Route::get('/profile',        [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile',      [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile',     [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Admin
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminDashboard::class, 'index'])->name('dashboard');
});

require __DIR__.'/auth.php';