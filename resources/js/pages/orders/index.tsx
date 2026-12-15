import { Head, Link } from '@inertiajs/react';

type Customer = {
    id: number;
    name: string;
};

type Order = {
    id: number;
    order_number: string;
    subtotal: string;
    discount: string;
    shipping_cost: string;
    tax: string;
    total: string;
    payment_status: string;
    status: string;
    created_at: string;
    customer: Customer | null;
    items_count: number;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedOrders = {
    data: Order[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
};

type OrdersProps = {
    orders: PaginatedOrders;
};
const formatPrice = (price: string | number) => {
    return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
    }).format(Number(price));
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-MA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};
export default function OrdersIndex({ orders }: OrdersProps) {
    return (
        <>
            <Head title="Orders" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Orders
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage and track your store orders.
                        </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Total orders: {orders.total}
                    </div>
                </div>
                            {/* Orders Table */}
                    <div className="overflow-hidden rounded-xl border border-sidebar-border">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="text-left">
                                        <th className="px-4 py-4 font-medium">Order</th>
                                        <th className="px-4 py-4 font-medium">Customer</th>
                                        <th className="px-4 py-4 font-medium">Date</th>
                                        <th className="px-4 py-4 font-medium">Items</th>
                                        <th className="px-4 py-4 font-medium">Total</th>
                                        <th className="px-4 py-4 font-medium">Payment</th>
                                        <th className="px-4 py-4 font-medium">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-sidebar-border">
                                    {orders.data.length > 0 ? (
                                        orders.data.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="transition-colors hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-4 font-medium">
                                                    {order.order_number}
                                                </td>

                                                <td className="px-4 py-4">
                                                    {order.customer?.name ?? 'Guest'}
                                                </td>

                                                <td className="px-4 py-4 text-muted-foreground">
                                                    {formatDate(order.created_at)}
                                                </td>

                                                <td className="px-4 py-4">
                                                    {order.items_count}
                                                </td>

                                                <td className="px-4 py-4 font-medium">
                                                    {formatPrice(order.total)}
                                                </td>

                                                <td className="px-4 py-4">
                                                    {order.payment_status}
                                                </td>

                                                <td className="px-4 py-4">
                                                    {order.status}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-4 py-12 text-center text-muted-foreground"
                                            >
                                                No orders found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    {/* Pagination */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing {orders.from ?? 0} to {orders.to ?? 0} of{' '}
                            {orders.total} orders
                        </p>

                        <div className="flex flex-wrap items-center gap-1">
                            {orders.links.map((link, index) => {
                                const label = link.label
                                    .replace('&laquo;', '«')
                                    .replace('&raquo;', '»');

                                return link.url ? (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        preserveScroll
                                        className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                                            link.active
                                                ? 'border-primary bg-primary text-primary-foreground'
                                                : 'border-sidebar-border hover:bg-muted'
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                ) : (
                                    <span
                                        key={index}
                                        className="cursor-not-allowed rounded-md border border-sidebar-border px-3 py-2 text-sm text-muted-foreground opacity-50"
                                    >
                                        {label}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
            </div>

        </>
    );
}