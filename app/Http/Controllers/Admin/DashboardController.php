<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total_revenue' => Order::where('payment_status', 'paid')->sum('total'),
            'total_orders'  => Order::count(),
            'total_products'=> Product::count(),
            'total_users'   => User::where('role', 'customer')->count(),
        ];

        $recentOrders = Order::with('user')
            ->latest()
            ->limit(5)
            ->get(['id','order_number','status','total','created_at','user_id']);

        $lowStock = Product::where('stock', '<=', 10)->where('is_active', true)->limit(5)->get(['id','name','stock','sku']);

        return Inertia::render('Admin/Dashboard', compact('stats', 'recentOrders', 'lowStock'));
    }
}