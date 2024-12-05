<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminProductTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;
    private User $customer;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin    = User::factory()->create(['role' => 'admin']);
        $this->customer = User::factory()->create(['role' => 'customer']);
        Category::factory()->create();
    }

    public function test_admin_can_access_products_list(): void
    {
        $this->actingAs($this->admin)->get('/admin/products')->assertStatus(200);
    }

    public function test_customer_cannot_access_admin(): void
    {
        $this->actingAs($this->customer)->get('/admin')->assertStatus(403);
    }

    public function test_admin_can_create_product(): void
    {
        $category = Category::first();
        $this->actingAs($this->admin)->post('/admin/products', [
            'category_id'       => $category->id,
            'name'              => 'New Test Product',
            'price'             => 49.99,
            'stock'             => 25,
            'is_active'         => true,
            'is_featured'       => false,
        ])->assertRedirect('/admin/products');

        $this->assertDatabaseHas('products', ['name' => 'New Test Product']);
    }

    public function test_admin_can_update_product(): void
    {
        $product = Product::factory()->create();
        $this->actingAs($this->admin)->put("/admin/products/{$product->id}", [
            'category_id' => $product->category_id,
            'name'        => 'Updated Name',
            'price'       => $product->price,
            'stock'       => $product->stock,
            'is_active'   => true,
            'is_featured' => false,
        ])->assertRedirect('/admin/products');

        $this->assertEquals('Updated Name', $product->fresh()->name);
    }

    public function test_admin_can_soft_delete_product(): void
    {
        $product = Product::factory()->create();
        $this->actingAs($this->admin)->delete("/admin/products/{$product->id}");
        $this->assertSoftDeleted('products', ['id' => $product->id]);
    }
}