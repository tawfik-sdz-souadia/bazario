<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index()
    {
        return Inertia::render('Categories/Index', [
            'categories' => Category::withCount(['activeProducts'])->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }

    public function show(Category $category)
    {
        abort_if(!$category->is_active, 404);

        $products = $category->activeProducts()->latest()->paginate(12);

        return Inertia::render('Categories/Show', [
            'category' => $category,
            'products' => $products,
        ]);
    }
}