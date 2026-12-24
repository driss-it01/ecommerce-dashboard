import { Head, Link } from '@inertiajs/react';

type Customer = {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string | null;
    city: string | null;
    country: string | null;
    orders_count: number;
    total_spent: string | number | null;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedCustomers = {
    data: Customer[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
};

type CustomersProps = {
    customers: PaginatedCustomers;
};
const formatPrice = (price: string | number | null) => {
    return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
    }).format(Number(price ?? 0));
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-MA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};
export default function CustomersIndex({
    customers,
}: CustomersProps) {
    return (
        <>
            <Head title="Customers" />

            <div className="flex flex-col gap-6 p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Customers
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage and view your store customers.
                        </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Total customers: {customers.total}
                    </div>
                </div>
                {/* Customers Table */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="px-4 py-4 font-medium">Customer</th>
                                    <th className="px-4 py-4 font-medium">Email</th>
                                    <th className="px-4 py-4 font-medium">Phone</th>
                                    <th className="px-4 py-4 font-medium">Location</th>
                                    <th className="px-4 py-4 font-medium">Orders</th>
                                    <th className="px-4 py-4 font-medium">Total Spent</th>
                                    <th className="px-4 py-4 font-medium">Joined</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-sidebar-border">
                                {customers.data.length > 0 ? (
                                    customers.data.map((customer) => (
                                        <tr
                                            key={customer.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            {/* Customer */}
                                            <td className="px-4 py-4">
                                                <div className="font-medium">
                                                    {customer.first_name} {customer.last_name}
                                                </div>
                                            </td>

                                            {/* Email */}
                                            <td className="px-4 py-4 text-muted-foreground">
                                                {customer.email}
                                            </td>

                                            {/* Phone */}
                                            <td className="px-4 py-4">
                                                {customer.phone ?? 'N/A'}
                                            </td>

                                            {/* Location */}
                                            <td className="px-4 py-4 text-muted-foreground">
                                                {[customer.city, customer.country]
                                                    .filter(Boolean)
                                                    .join(', ') || 'N/A'}
                                            </td>

                                            {/* Orders */}
                                            <td className="px-4 py-4">
                                                {customer.orders_count}
                                            </td>

                                            {/* Total Spent */}
                                            <td className="px-4 py-4 font-medium">
                                                {formatPrice(customer.total_spent)}
                                            </td>

                                            {/* Joined */}
                                            <td className="px-4 py-4 text-muted-foreground">
                                                {formatDate(customer.created_at)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            No customers found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}