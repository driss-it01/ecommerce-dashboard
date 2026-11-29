<?php

namespace Database\Factories;

use App\Models\Order;
use App\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
         $subtotal = fake()->randomFloat(2, 100, 5000);
        $discount = fake()->randomFloat(2, 0, 100);
        $shipping = fake()->randomFloat(2, 0, 50);
        $tax = fake()->randomFloat(2, 0, 200);
        return [
            'customer_id' => Customer::factory(),
            'order_number' => 'ORD-' . fake()->unique()->numerify('######'),
            'subtotal' => $subtotal,
            'discount' => $discount,
            'shipping_cost' => $shipping,
            'tax' => $tax,
            'total' => max(0, $subtotal - $discount + $shipping + $tax),
            'payment_status' => fake()->randomElement([
                'paid',
                'paid',
                'pending',
                'failed',
                'refunded',
            ]),
            'status' => fake()->randomElement([
                'pending',
                'processing',
                'shipped',
                'delivered',
                'cancelled',
            ]),
        ];
    }
}
