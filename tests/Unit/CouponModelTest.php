<?php

namespace Tests\Unit;

use App\Models\Coupon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CouponModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_percentage_coupon_calculates_correctly(): void
    {
        $coupon = Coupon::factory()->create(['type' => 'percentage', 'value' => 20, 'min_order' => 0]);
        $this->assertEquals(20.00, $coupon->discount(100));
    }

    public function test_fixed_coupon_calculates_correctly(): void
    {
        $coupon = Coupon::factory()->create(['type' => 'fixed', 'value' => 15, 'min_order' => 0]);
        $this->assertEquals(15.00, $coupon->discount(50));
    }

    public function test_coupon_discount_capped_at_subtotal(): void
    {
        $coupon = Coupon::factory()->create(['type' => 'fixed', 'value' => 200, 'min_order' => 0]);
        $this->assertEquals(30.00, $coupon->discount(30));
    }

    public function test_coupon_not_applied_below_min_order(): void
    {
        $coupon = Coupon::factory()->create(['type' => 'percentage', 'value' => 10, 'min_order' => 50]);
        $this->assertEquals(0.0, $coupon->discount(30));
    }

    public function test_expired_coupon_is_invalid(): void
    {
        $coupon = Coupon::factory()->create(['expires_at' => now()->subDay(), 'is_active' => true]);
        $this->assertFalse($coupon->isValid());
    }

    public function test_max_uses_exceeded_is_invalid(): void
    {
        $coupon = Coupon::factory()->create(['max_uses' => 10, 'used_count' => 10]);
        $this->assertFalse($coupon->isValid());
    }
}