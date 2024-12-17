<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('Home', [
            'featuredProducts' => Product::with('category')
                ->where('is_featured', true)
                ->where('is_active', true)
                ->latest()
                ->limit(8)
                ->get(),
            'categories' => Category::where('is_active', true)
                ->orderBy('sort_order')
                ->limit(6)
                ->get(),
        ]);
    }
}