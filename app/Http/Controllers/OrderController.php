<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders =Order::query()
            ->with('customer')
            ->withCount('items')
            ->latest()
            ->paginate(20);
        
        return Inertia::render('orders/index', [
    'orders' => $orders,
]);   
    }
}
