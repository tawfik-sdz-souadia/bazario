<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CartTest extends TestCase
{
    use RefreshDatabase;

    private Product $product;

    protected function setUp(): void
    {
        parent::setUp();
        Category::factory()->create();
        $this->product = Product::factory()->create(['stock' => 10, 'is_active' => true]);
    }

    public function test_cart_page_loads(): void
    {
        $this->get('/cart')->assertStatus(200);
    }

    public function test_can_add_product_to_cart(): void
    {
        $this->post('/cart', ['product_id' => $this->product->id, 'quantity' => 2])
             ->assertRedirect();

        $this->get('/cart')->assertInertia(
            fn($page) => $page->component('Cart/Index')->where('count', 2)
        );
    }

    public function test_cannot_add_out_of_stock_product(): void
    {
        $outOfStock = Product::factory()->create(['stock' => 0, 'is_active' => true]);
        $this->post('/cart', ['product_id' => $outOfStock->id])->assertRedirect();
        $this->get('/cart')->assertInertia(fn($p) => $p->where('count', 0));
    }

    public function test_can_update_cart_quantity(): void
    {
        $this->post('/cart', ['product_id' => $this->product->id, 'quantity' => 1]);
        $this->patch("/cart/{$this->product->id}", ['quantity' => 3]);
        $this->get('/cart')->assertInertia(fn($p) => $p->where('count', 3));
    }

    public function test_can_remove_item_from_cart(): void
    {
        $this->post('/cart', ['product_id' => $this->product->id, 'quantity' => 1]);
        $this->delete("/cart/{$this->product->id}");
        $this->get('/cart')->assertInertia(fn($p) => $p->where('count', 0));
    }
}