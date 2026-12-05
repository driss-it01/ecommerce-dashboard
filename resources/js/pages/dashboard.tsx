import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import {
    PieChart,
    Pie,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

type DashboardProps = {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    totalCustomers: number;
    revenueByCategory: {
        category: string;
        revenue: number | string;
    }[];
    topCategories: {
        category: string;
        revenue: number | string;
    }[];
    topProducts: {
        product_name: string;
        sku: string;
        quantity_sold: number;
        revenue: number | string;
    }[];
};

export default function Dashboard({
    totalRevenue,
    totalOrders,
    totalProducts,
    totalCustomers,
    revenueByCategory,
    topCategories,
    topProducts,
}: DashboardProps) {

    const formattedRevenue = new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
    }).format(totalRevenue);

    const stats = [
        { title: 'Total Revenue', value: formattedRevenue },
        { title: 'Total Orders', value: totalOrders.toLocaleString() },
        { title: 'Total Products', value: totalProducts.toLocaleString() },
        { title: 'Total Customers', value: totalCustomers.toLocaleString() },
    ];

    // Colors for each category
    const colors = [
        '#3B82F6',
        '#10B981',
        '#F59E0B',
        '#A78BFA',
        '#F43F5E',
        '#06B6D4',
        '#84CC16',
        '#64748B',
    ];

    // Prepare chart data
    const chartData = revenueByCategory.map((item, index) => ({
        ...item,
        revenue: Number(item.revenue),
        fill: colors[index % colors.length],
    }));

    // Prepare top categories
    const formattedTopCategories = topCategories.map((item) => ({
        ...item,
        revenue: Number(item.revenue),
    }));

    // Prepare top products
    const formattedTopProducts = topProducts.map((item) => ({
        ...item,
        revenue: Number(item.revenue),
    }));

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">

                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Overview
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-sidebar-border/70 bg-card p-5 shadow-sm dark:border-sidebar-border"
                        >
                            <p className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </p>

                            <p className="mt-3 text-2xl font-bold tracking-tight">
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Charts and Rankings */}
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

                    {/* Revenue by Category Chart */}
                    <div className="min-w-0 rounded-xl border bg-card p-5">

                        <h2 className="mb-4 text-lg font-semibold">
                            Revenue by Category
                        </h2>

                        <div className="h-[300px] w-full">

                            {chartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            dataKey="revenue"
                                            nameKey="category"
                                            innerRadius={75}
                                            outerRadius={110}
                                            paddingAngle={3}
                                            cx="50%"
                                            cy="50%"
                                        />

                                        <Tooltip
                                            formatter={(value) =>
                                                `${Number(value).toLocaleString('fr-MA')} MAD`
                                            }
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                                    No category revenue data available.
                                </div>
                            )}

                        </div>
                    </div>

                    {/* Top Categories */}
                    <div className="min-w-0 rounded-xl border bg-card p-5">

                        <h2 className="mb-4 text-lg font-semibold">
                            Top Categories
                        </h2>

                        <div className="space-y-4">

                            {formattedTopCategories.map((item, index) => (
                                <div
                                    key={item.category}
                                    className="flex items-center justify-between gap-3"
                                >

                                    <div className="flex min-w-0 items-center gap-3">

                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-semibold">
                                            {index + 1}
                                        </span>

                                        <span className="truncate text-sm font-medium">
                                            {item.category}
                                        </span>

                                    </div>

                                    <span className="shrink-0 text-sm font-semibold tabular-nums">
                                        {item.revenue.toLocaleString('fr-MA')} MAD
                                    </span>

                                </div>
                            ))}

                            {formattedTopCategories.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    No category data available.
                                </p>
                            )}

                        </div>
                    </div>

                    {/* Top Products */}
                    <div className="min-w-0 rounded-xl border bg-card p-5">

                        <h2 className="mb-4 text-lg font-semibold">
                            Top Products
                        </h2>

                        <div className="space-y-4">

                            {formattedTopProducts.map((item, index) => (
                                <div
                                    key={item.sku}
                                    className="flex items-start justify-between gap-3"
                                >

                                    <div className="flex min-w-0 items-start gap-3">

                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-semibold">
                                            {index + 1}
                                        </span>

                                        <div className="min-w-0">

                                            <p className="truncate text-sm font-medium">
                                                {item.product_name}
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                SKU: {item.sku}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="shrink-0 text-right">

                                        <p className="text-sm font-semibold tabular-nums">
                                            {item.quantity_sold.toLocaleString('fr-MA')}
                                        </p>

                                        <p className="text-xs text-muted-foreground">
                                            Sold
                                        </p>

                                    </div>

                                </div>
                            ))}

                            {formattedTopProducts.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    No product data available.
                                </p>
                            )}

                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
