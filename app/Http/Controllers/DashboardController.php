<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use App\Models\Product;
use App\Models\OrderItem;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response{
        return Inertia::render('dashboard', [
            'totalRevenue' => Order::where('payment_status' , 'paid')
                ->sum('total'),
                'totalOrders' => Order::count(),
                'totalProducts' => Product::count(),
                'totalCustomers' => Customer::count(),

            'revenueByCategory' => OrderItem::query()
                ->whereHas('order', function($query){
                    $query->where('payment_status', 'paid');
                })
                ->join('products', 'order_items.product_id', '=', 'products.id')
                ->join('categories', 'products.category_id', '=', 'categories.id')
                ->selectRaw('categories.name as category, SUM(order_items.quantity * order_items.unit_price) as revenue')
                ->groupBy('categories.id', 'categories.name')
                ->orderByDesc('revenue')
                ->get(),

            // top 5 Categories by revenue
            'topCategories' => OrderItem::query()
                ->whereHas('order', function($query){
                    $query->where('payment_status', 'paid');
                })
                ->join('products', 'order_items.product_id', '=', 'products.id')
                ->join('categories', 'products.category_id', '=', 'categories.id')
                ->selectRaw('categories.name as category, SUM(order_items.quantity * order_items.unit_price) as revenue')
                ->groupBy('categories.id', 'categories.name')
                ->orderByDesc('revenue')
                ->limit(5)
                ->get(),

            // top 5 Products by revenue
            'topProducts' => OrderItem::query()
                ->whereHas('order', function ($query) {
                    $query->where('payment_status', 'paid');
                })
                ->join('products', 'order_items.product_id', '=', 'products.id')
                ->selectRaw('
                    products.name as product_name,
                    products.sku as sku,
                    SUM(order_items.quantity) as quantity_sold,
                    SUM(order_items.quantity * order_items.unit_price) as revenue
                ')
                ->groupBy('products.id', 'products.name', 'products.sku')
                ->orderByDesc('quantity_sold')
                ->limit(5)
                ->get(),    


        ]);
    }
}
