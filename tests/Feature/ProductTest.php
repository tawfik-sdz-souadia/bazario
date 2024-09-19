<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Category::factory()->create(['name' => 'Electronics', 'slug' => 'electronics']);
    }

    public function test_products_page_loads(): void
    {
        $response = $this->get('/products');
        $response->assertStatus(200);
    }

    public function test_products_are_paginated(): void
    {
        Product::factory()->count(20)->create();
        $response = $this->get('/products');
        $response->assertStatus(200);
        $response->assertInertia(fn($page) => $page->component('Products/Index'));
    }

    public function test_product_detail_page_loads(): void
    {
        $product = Product::factory()->create(['is_active' => true]);
        $response = $this->get("/products/{$product->slug}");
        $response->assertStatus(200);
    }

    public function test_inactive_product_returns_404(): void
    {
        $product = Product::factory()->create(['is_active' => false]);
        $response = $this->get("/products/{$product->slug}");
        $response->assertStatus(404);
    }

    public function test_products_can_be_filtered_by_category(): void
    {
        $category = Category::first();
        Product::factory()->count(5)->create(['category_id' => $category->id]);
        $response = $this->get("/products?category={$category->slug}");
        $response->assertStatus(200);
    }

    public function test_products_can_be_searched(): void
    {
        Product::factory()->create(['name' => 'Wireless Headphones', 'is_active' => true]);
        $response = $this->get('/products?search=Wireless');
        $response->assertStatus(200);
        $response->assertInertia(fn($page) => $page->where('filters.search', 'Wireless'));
    }
}