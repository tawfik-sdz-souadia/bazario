<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $name  = $this->faker->unique()->words(3, true);
        $price = $this->faker->randomFloat(2, 9.99, 299.99);

        return [
            'category_id'       => Category::inRandomOrder()->first()?->id ?? 1,
            'name'              => ucwords($name),
            'slug'              => Str::slug($name) . '-' . $this->faker->unique()->numberBetween(1000, 9999),
            'description'       => $this->faker->paragraphs(3, true),
            'short_description' => $this->faker->sentence(12),
            'price'             => $price,
            'compare_price'     => $this->faker->boolean(40) ? round($price * 1.3, 2) : null,
            'stock'             => $this->faker->numberBetween(0, 200),
            'sku'               => strtoupper($this->faker->bothify('SKU-####-????')),
            'images'            => [],
            'is_active'         => true,
            'is_featured'       => $this->faker->boolean(20),
            'weight'            => $this->faker->randomFloat(2, 0.1, 10),
        ];
    }
}