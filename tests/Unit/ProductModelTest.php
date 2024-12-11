<?php

namespace Tests\Unit;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductModelTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Category::factory()->create();
    }

    public function test_product_is_on_sale_when_compare_price_is_higher(): void
    {
        $product = Product::factory()->create(['price' => 50, 'compare_price' => 70]);
        $this->assertTrue($product->isOnSale());
    }

    public function test_product_is_not_on_sale_without_compare_price(): void
    {
        $product = Product::factory()->create(['compare_price' => null]);
        $this->assertFalse($product->isOnSale());
    }

    public function test_discount_percentage_is_correct(): void
    {
        $product = Product::factory()->create(['price' => 75, 'compare_price' => 100]);
        $this->assertEquals(25, $product->discountPercentage());
    }

    public function test_product_in_stock_returns_true_when_stock_positive(): void
    {
        $product = Product::factory()->create(['stock' => 5]);
        $this->assertTrue($product->inStock());
    }

    public function test_product_in_stock_returns_false_when_zero(): void
    {
        $product = Product::factory()->create(['stock' => 0]);
        $this->assertFalse($product->inStock());
    }

    public function test_product_soft_deletes(): void
    {
        $product = Product::factory()->create();
        $product->delete();
        $this->assertSoftDeleted('products', ['id' => $product->id]);
        $this->assertNotNull(Product::withTrashed()->find($product->id));
    }
}