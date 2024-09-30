<?php

namespace Tests\Unit;

use App\Models\Product;
use App\Services\CartService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Session;
use Tests\TestCase;

class CartServiceTest extends TestCase
{
    use RefreshDatabase;

    private CartService $cart;

    protected function setUp(): void
    {
        parent::setUp();
        $this->cart = new CartService();
        Session::flush();
    }

    public function test_cart_is_empty_by_default(): void
    {
        $this->assertTrue($this->cart->isEmpty());
        $this->assertEquals(0, $this->cart->count());
        $this->assertEquals(0.0, $this->cart->total());
    }

    public function test_can_add_product(): void
    {
        $product = Product::factory()->create(['price' => 19.99, 'stock' => 5]);
        $this->cart->add($product, 2);
        $this->assertEquals(2, $this->cart->count());
        $this->assertEquals(39.98, $this->cart->total());
    }

    public function test_adding_same_product_increments_quantity(): void
    {
        $product = Product::factory()->create(['price' => 10.00, 'stock' => 10]);
        $this->cart->add($product, 2);
        $this->cart->add($product, 3);
        $this->assertEquals(5, $this->cart->count());
    }

    public function test_quantity_capped_at_stock(): void
    {
        $product = Product::factory()->create(['stock' => 3]);
        $this->cart->add($product, 10);
        $this->assertEquals(3, $this->cart->count());
    }

    public function test_can_remove_product(): void
    {
        $product = Product::factory()->create(['stock' => 5]);
        $this->cart->add($product);
        $this->cart->remove($product->id);
        $this->assertTrue($this->cart->isEmpty());
    }

    public function test_can_clear_cart(): void
    {
        $p1 = Product::factory()->create(['stock' => 5]);
        $p2 = Product::factory()->create(['stock' => 5]);
        $this->cart->add($p1);
        $this->cart->add($p2);
        $this->cart->clear();
        $this->assertTrue($this->cart->isEmpty());
    }
}