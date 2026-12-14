
import { Head, Link } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    name: string;
    sku: string;
    price: string;
    compare_at_price: string | null;
    stock: number;
    status: string;
    category: Category | null;
    last_ordered_at: string | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedProducts = {
    data: Product[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
};

type ProductsProps = {
    products: PaginatedProducts;
};

const formatPrice = (price: string | number) => {
    return new Intl.NumberFormat('fr-MA', {
        style: 'currency',
        currency: 'MAD',
    }).format(Number(price));
};

const formatDate = (date: string | null) => {
    if (!date) {
        return 'Never ordered';
    }

    return new Date(date).toLocaleDateString('fr-MA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

export default function ProductsIndex({ products }: ProductsProps) {
    return (
        <>
            <Head title="Products" />

            <div className="flex flex-col gap-6 p-6">

                {/* Page Header */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Products
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage your store products and inventory.
                        </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Total products: {products.total}
                    </div>
                </div>

                {/* Products Table */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">

                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="px-4 py-4 font-medium">Product</th>
                                    <th className="px-4 py-4 font-medium">Category</th>
                                    <th className="px-4 py-4 font-medium">Price</th>
                                    <th className="px-4 py-4 font-medium">Stock</th>
                                    <th className="px-4 py-4 font-medium">Status</th>
                                    <th className="px-4 py-4 font-medium">Last Ordered</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-sidebar-border">
                                {products.data.length > 0 ? (
                                    products.data.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            {/* Product */}
                                            <td className="px-4 py-4">
                                                <div className="font-medium">
                                                    {product.name}
                                                </div>

                                                <div className="mt-1 text-xs text-muted-foreground">
                                                    {product.sku}
                                                </div>
                                            </td>

                                            {/* Category */}
                                            <td className="px-4 py-4 text-muted-foreground">
                                                {product.category?.name ?? 'Uncategorized'}
                                            </td>

                                            {/* Price */}
                                            <td className="px-4 py-4">
                                                <div className="font-medium">
                                                    {formatPrice(product.price)}
                                                </div>

                                                {product.compare_at_price && (
                                                    <div className="text-xs text-muted-foreground line-through">
                                                        {formatPrice(product.compare_at_price)}
                                                    </div>
                                                )}
                                            </td>

                                            {/* Stock */}
                                            <td className="px-4 py-4">
                                                <span
                                                    className={
                                                        product.stock <= 5
                                                            ? 'font-medium text-red-500'
                                                            : 'text-foreground'
                                                    }
                                                >
                                                    {product.stock}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-4 py-4">
                                                <span
                                                    className={
                                                        product.status === 'active'
                                                            ? 'rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500'
                                                            : 'rounded-full bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-500'
                                                    }
                                                >
                                                    {product.status}
                                                </span>
                                            </td>

                                            {/* Last Ordered */}
                                            <td className="px-4 py-4 text-muted-foreground">
                                                {formatDate(
                                                    product.last_ordered_at
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            No products found.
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
                        Showing {products.from ?? 0} to {products.to ?? 0} of{' '}
                        {products.total} products
                    </p>

                    <div className="flex flex-wrap items-center gap-1">
                        {products.links.map((link, index) => {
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
