<?php

namespace App\Http\Controllers;

use App\Models\Coupon;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function apply(Request $request)
    {
        $request->validate(['code' => 'required|string']);

        $coupon = Coupon::where('code', strtoupper($request->code))->first();

        if (!$coupon || !$coupon->isValid()) {
            return back()->withErrors(['code' => 'Invalid or expired coupon code.']);
        }

        session(['coupon_code' => $coupon->code]);
        return back()->with('success', "Coupon \"{$coupon->code}\" applied!");
    }

    public function remove()
    {
        session()->forget('coupon_code');
        return back()->with('success', 'Coupon removed.');
    }
}