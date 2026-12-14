<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\OrderItem;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{

public function index(): Response
{
    $products = Product::query()
        ->with('category')
        ->addSelect([
            'last_ordered_at' => OrderItem::query()
                ->select('orders.created_at')
                ->join('orders', 'orders.id', '=', 'order_items.order_id')
                ->whereColumn('order_items.product_id', 'products.id')
                ->orderByDesc('orders.created_at')
                ->limit(1),
        ])
        ->orderByRaw('last_ordered_at IS NULL ASC')
        ->orderByDesc('last_ordered_at')
        ->orderByDesc('products.created_at')
        ->paginate(20);

    return Inertia::render('products/index', [
        'products' => $products,
    ]);
}

}
