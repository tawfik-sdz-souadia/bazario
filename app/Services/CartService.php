<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Session;

class CartService
{
    private const SESSION_KEY = 'cart';

    public function items(): Collection
    {
        return collect(Session::get(self::SESSION_KEY, []));
    }

    public function add(Product $product, int $quantity = 1): void
    {
        $cart = Session::get(self::SESSION_KEY, []);
        $key  = $product->id;

        if (isset($cart[$key])) {
            $cart[$key]['quantity'] += $quantity;
        } else {
            $cart[$key] = [
                'id'       => $product->id,
                'name'     => $product->name,
                'slug'     => $product->slug,
                'price'    => (float) $product->price,
                'image'    => $product->images[0] ?? null,
                'quantity' => $quantity,
                'stock'    => $product->stock,
            ];
        }

        // Cap at available stock
        $cart[$key]['quantity'] = min($cart[$key]['quantity'], $product->stock);
        Session::put(self::SESSION_KEY, $cart);
    }

    public function update(int $productId, int $quantity): void
    {
        $cart = Session::get(self::SESSION_KEY, []);
        if (isset($cart[$productId])) {
            if ($quantity <= 0) {
                unset($cart[$productId]);
            } else {
                $cart[$productId]['quantity'] = min($quantity, $cart[$productId]['stock']);
            }
            Session::put(self::SESSION_KEY, $cart);
        }
    }

    public function remove(int $productId): void
    {
        $cart = Session::get(self::SESSION_KEY, []);
        unset($cart[$productId]);
        Session::put(self::SESSION_KEY, $cart);
    }

    public function clear(): void
    {
        Session::forget(self::SESSION_KEY);
    }

    public function total(): float
    {
        return $this->items()->sum(fn($i) => $i['price'] * $i['quantity']);
    }

    public function count(): int
    {
        return $this->items()->sum('quantity');
    }

    public function isEmpty(): bool
    {
        return $this->items()->isEmpty();
    }
}