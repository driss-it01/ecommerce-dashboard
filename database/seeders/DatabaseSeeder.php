<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\Customer;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Prevent duplicate demo data
        if (
            Product::exists() ||
            Customer::exists() ||
            Order::exists() ||
            OrderItem::exists()
        ) {
            $this->command?->warn('Demo data already exists. Seeding skipped.');
            return;
        }

        // 1. Create Categories
        $categoryNames = [
            'Electronics',
            'Clothing',
            'Home & Kitchen',
            'Books',
            'Toys & Games',
            'Sports',
            'Accessories',
            'Beauty',
        ];

        $categories = collect();

        foreach ($categoryNames as $name) {
            $categories->push(
                Category::firstOrCreate(
                    ['slug' => \Illuminate\Support\Str::slug($name)],
                    [
                        'name' => $name,
                        'description' => "Products in the {$name} category.",
                        'is_active' => true,
                    ]
                )
            );
        }

        // 2. Create Products
        $products = collect();

        foreach (range(1, 40) as $i) {
            $category = $categories->random();

            $products->push(
                Product::factory()->create([
                    'category_id' => $category->id,
                ])
            );
        }

        // 3. Create Customers
        $customers = Customer::factory()->count(30)->create();

        // 4. Create Orders and Order Items
        $statusOptions = [
            ['status' => 'delivered', 'payment_status' => 'paid'],
            ['status' => 'shipped', 'payment_status' => 'paid'],
            ['status' => 'processing', 'payment_status' => 'paid'],
            ['status' => 'pending', 'payment_status' => 'pending'],
            ['status' => 'cancelled', 'payment_status' => 'failed'],
            ['status' => 'delivered', 'payment_status' => 'refunded'],
        ];

        foreach (range(1, 80) as $i) {
            $customer = $customers->random();
            $orderStatus = fake()->randomElement($statusOptions);

            $order = Order::factory()->create([
                'customer_id' => $customer->id,
                'subtotal' => 0,
                'discount' => 0,
                'shipping_cost' => 0,
                'tax' => 0,
                'total' => 0,
                'status' => $orderStatus['status'],
                'payment_status' => $orderStatus['payment_status'],
                'created_at' => fake()->dateTimeBetween('-11 months', 'now'),
            ]);

            $subtotal = 0;

            // Each order contains between 1 and 4 items
            foreach (range(1, fake()->numberBetween(1, 4)) as $item) {
                $product = $products->random();

                $quantity = fake()->numberBetween(1, 3);
                $unitPrice = (float) $product->price;
                $lineTotal = round($quantity * $unitPrice, 2);

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'sku' => $product->sku,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'total' => $lineTotal,
                ]);

                $subtotal += $lineTotal;
            }

            $shipping = fake()->randomElement([0, 15, 25, 35]);

            $order->update([
                'subtotal' => $subtotal,
                'shipping_cost' => $shipping,
                'total' => $subtotal + $shipping,
            ]);
        }

        $this->command?->info('E-commerce demo data seeded successfully!');
    }
}
