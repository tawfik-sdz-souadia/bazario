<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function __construct(private CartService $cart) {}

    public function index()
    {
        if ($this->cart->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $subtotal  = $this->cart->total();
        $shipping  = $subtotal >= 50 ? 0 : 9.99;
        $tax       = round($subtotal * 0.08, 2);

        return Inertia::render('Checkout/Index', [
            'items'    => $this->cart->items()->values(),
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'tax'      => $tax,
            'total'    => round($subtotal + $shipping + $tax, 2),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'first_name'   => 'required|string|max:100',
            'last_name'    => 'required|string|max:100',
            'email'        => 'required|email',
            'phone'        => 'required|string|max:20',
            'address'      => 'required|string|max:255',
            'city'         => 'required|string|max:100',
            'state'        => 'required|string|max:100',
            'zip'          => 'required|string|max:20',
            'country'      => 'required|string|max:100',
            'payment'      => 'required|in:card,paypal,cod',
        ]);

        if ($this->cart->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $subtotal = $this->cart->total();
        $shipping = $subtotal >= 50 ? 0 : 9.99;
        $tax      = round($subtotal * 0.08, 2);
        $total    = round($subtotal + $shipping + $tax, 2);

        DB::transaction(function () use ($request, $subtotal, $shipping, $tax, $total) {
            $order = Order::create([
                'user_id'          => auth()->id(),
                'order_number'     => Order::generateNumber(),
                'status'           => 'pending',
                'subtotal'         => $subtotal,
                'shipping'         => $shipping,
                'tax'              => $tax,
                'total'            => $total,
                'payment_method'   => $request->payment,
                'payment_status'   => $request->payment === 'cod' ? 'unpaid' : 'pending',
                'shipping_address' => $request->only(['first_name','last_name','email','phone','address','city','state','zip','country']),
            ]);

            foreach ($this->cart->items() as $item) {
                $product = Product::find($item['id']);
                if ($product) {
                    OrderItem::create([
                        'order_id'     => $order->id,
                        'product_id'   => $product->id,
                        'product_name' => $item['name'],
                        'price'        => $item['price'],
                        'quantity'     => $item['quantity'],
                        'total'        => $item['price'] * $item['quantity'],
                    ]);
                    $product->decrement('stock', $item['quantity']);
                }
            }

            $this->cart->clear();
            session(['last_order_id' => $order->id]);
        });

        return redirect()->route('checkout.success');
    }

    public function success()
    {
        $orderId = session('last_order_id');
        $order   = $orderId ? Order::with('items')->find($orderId) : null;
        return Inertia::render('Checkout/Success', compact('order'));
    }
}