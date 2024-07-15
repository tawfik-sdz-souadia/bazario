<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'user_id','order_number','status','subtotal','shipping','tax',
        'total','payment_method','payment_status','shipping_address','notes','paid_at',
    ];

    protected $casts = [
        'shipping_address' => 'array',
        'subtotal'         => 'decimal:2',
        'shipping'         => 'decimal:2',
        'tax'              => 'decimal:2',
        'total'            => 'decimal:2',
        'paid_at'          => 'datetime',
    ];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }

    public function items(): HasMany { return $this->hasMany(OrderItem::class); }

    public static function generateNumber(): string
    {
        return 'BZR-' . strtoupper(substr(uniqid(), -6)) . '-' . date('Y');
    }
}