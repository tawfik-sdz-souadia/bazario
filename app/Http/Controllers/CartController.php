<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function __construct(private CartService $cart) {}

    public function index()
    {
        return Inertia::render('Cart/Index', [
            'items' => $this->cart->items()->values(),
            'total' => $this->cart->total(),
            'count' => $this->cart->count(),
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'integer|min:1|max:99',
        ]);

        $product = Product::findOrFail($request->product_id);

        if (!$product->is_active || !$product->inStock()) {
            return back()->with('error', 'Product is not available.');
        }

        $this->cart->add($product, $request->integer('quantity', 1));
        return back()->with('success', 'Added to cart!');
    }

    public function update(Request $request, int $id)
    {
        $request->validate(['quantity' => 'required|integer|min:0']);
        $this->cart->update($id, $request->quantity);
        return back();
    }

    public function remove(int $id)
    {
        $this->cart->remove($id);
        return back()->with('success', 'Item removed.');
    }

    public function clear()
    {
        $this->cart->clear();
        return back()->with('success', 'Cart cleared.');
    }
}