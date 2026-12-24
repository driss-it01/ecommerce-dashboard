<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CategoryController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])
    ->name('dashboard');

    Route::get('products', [ProductController::class, 'index'])
    ->name('products.index');

    Route::get('orders', [OrderController::class, 'index'])
    ->name('orders.index');

    Route::get('customers', [CustomerController::class, 'index'])
    ->name('customers.index');

    Route::get('categories', [CategoryController::class, 'index'])
    ->name('categories.index');
});

require __DIR__.'/settings.php';
