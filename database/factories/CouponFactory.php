<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CouponFactory extends Factory
{
    public function definition(): array
    {
        return [
            'code'       => strtoupper($this->faker->bothify('SAVE-####')),
            'type'       => $this->faker->randomElement(['percentage', 'fixed']),
            'value'      => $this->faker->randomFloat(2, 5, 50),
            'min_order'  => $this->faker->randomFloat(2, 0, 30),
            'max_uses'   => $this->faker->optional()->numberBetween(10, 500),
            'used_count' => 0,
            'is_active'  => true,
            'expires_at' => $this->faker->optional()->dateTimeBetween('now', '+6 months'),
        ];
    }
}