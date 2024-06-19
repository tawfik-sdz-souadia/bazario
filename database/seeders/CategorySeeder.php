<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Electronics',   'description' => 'Gadgets and devices'],
            ['name' => 'Clothing',      'description' => 'Fashion and apparel'],
            ['name' => 'Home & Garden', 'description' => 'Home decor and garden supplies'],
            ['name' => 'Books',         'description' => 'Books and stationery'],
            ['name' => 'Sports',        'description' => 'Sports and outdoor gear'],
            ['name' => 'Beauty',        'description' => 'Beauty and personal care'],
        ];

        foreach ($categories as $i => $cat) {
            Category::create([
                'name'       => $cat['name'],
                'slug'       => Str::slug($cat['name']),
                'description'=> $cat['description'],
                'is_active'  => true,
                'sort_order' => $i + 1,
            ]);
        }
    }
}