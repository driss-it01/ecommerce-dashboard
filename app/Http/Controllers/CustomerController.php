<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;
use App\Models\Customer;

class CustomerController extends Controller
{
    public function index(): Response
    {
        $customers = Customer::query()
            ->withCount('orders')
            ->withSum('orders as total_spent', 'total')
            ->orderByDesc('created_at')
            ->paginate(20);
        
        return Inertia::render('customers/index', [
            'customers' => $customers,
        ]);
    }
}
