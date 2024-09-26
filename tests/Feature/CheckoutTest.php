<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CheckoutTest extends TestCase
{
    use RefreshDatabase;

    private User    $user;
    private Product $product;

    protected function setUp(): void
    {
        parent::setUp();
        Category::factory()->create();
        $this->user    = User::factory()->create();
        $this->product = Product::factory()->create(['stock' => 10, 'price' => 25.00, 'is_active' => true]);
    }

    private function checkoutPayload(): array
    {
        return [
            'first_name' => 'John', 'last_name' => 'Doe',
            'email'      => 'john@example.com', 'phone' => '555-0000',
            'address'    => '123 Main St', 'city' => 'Springfield',
            'state'      => 'IL', 'zip' => '62701', 'country' => 'US',
            'payment'    => 'cod',
        ];
    }

    public function test_guests_are_redirected_to_login(): void
    {
        $this->get('/checkout')->assertRedirect('/login');
    }

    public function test_checkout_requires_non_empty_cart(): void
    {
        $this->actingAs($this->user)->get('/checkout')->assertRedirect('/cart');
    }

    public function test_authenticated_user_can_place_order(): void
    {
        $this->actingAs($this->user);
        $this->post('/cart', ['product_id' => $this->product->id, 'quantity' => 2]);
        $this->post('/checkout', $this->checkoutPayload())->assertRedirect('/checkout/success');
        $this->assertDatabaseHas('orders', ['user_id' => $this->user->id]);
        $this->assertDatabaseHas('order_items', ['product_id' => $this->product->id, 'quantity' => 2]);
    }

    public function test_stock_is_decremented_after_order(): void
    {
        $this->actingAs($this->user);
        $this->post('/cart', ['product_id' => $this->product->id, 'quantity' => 3]);
        $this->post('/checkout', $this->checkoutPayload());
        $this->assertEquals(7, $this->product->fresh()->stock);
    }

    public function test_order_number_is_unique(): void
    {
        $num1 = Order::generateNumber();
        $num2 = Order::generateNumber();
        $this->assertNotEquals($num1, $num2);
    }
}