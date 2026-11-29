<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->words(3, true);
        return [
            'category_id' => Category::factory(),
            'name' => ucfirst($name),
            'slug' => Str::slug($name) . '-' . Str::lower(Str::random(5)),
            'sku' => fake()->unique()->bothify('SKU-####??'),
            'description' => fake()->sentence(),
            'price' => fake()->randomFloat(2, 20, 2000),
            'compare_at_price' => fake()->optional(0.4)->randomFloat(2, 200, 2500),
            'stock' => fake()->numberBetween(0, 150),
            'image' => null,
            'status' => fake()->randomElement(['active', 'active', 'active', 'draft', 'archived']),
        ];
    }
}
