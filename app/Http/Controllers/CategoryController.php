<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $categories = Category::query()
            ->withCount('products')
            ->orderByDesc('created_at')
            ->paginate(20);

        return Inertia::render('categories/index', [
            'categories' => $categories,
        ]);
    }
}
