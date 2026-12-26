import { Head, Link, router } from '@inertiajs/react';
import { CheckCircle2, Search  } from 'lucide-react';
import { useState } from 'react';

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
    search: string;
     flash: {
        success?: string | null; 
        error?: string | null;
    };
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

export default function ProductsIndex({ products, flash,search }: ProductsProps) {
    const [searchTerm, setSearchTerm] = useState(search ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        router.get(
            '/products',
            { search: searchTerm },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleDelete = (id: number, name: string) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`,
        );

        if (confirmed) {
            router.delete(`/products/${id}`);
        }
    };

    return (
        <>
            <Head title="Products" />
            
            <div className="flex flex-col gap-6 p-6">
                 {flash.success && (
                    <div className="flex items-center gap-3 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-600">
                        <CheckCircle2 className="h-5 w-5" />
                        <span>{flash.success}</span>
                    </div>
                )}
                {flash.error && (
                    <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600">
                        {flash.error}
                    </div>
                )}

                {/* Page Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Products
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage your store products and inventory.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-sm text-muted-foreground">
                            Total products: {products.total}
                        </div>

                        <Link
                            href="/products/create"
                            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                            + Add Product
                        </Link>
                    </div>
                </div>
                                {/* Search */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();

                        router.get(
                            '/products',
                            { search: searchTerm },
                            {
                                preserveState: true,
                                preserveScroll: true,
                                replace: true,
                            },
                        );
                    }}
                    className="flex max-w-md items-center gap-2"
                >
                    <div className="relative flex-1">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-md border border-sidebar-border bg-background py-2 pr-3 pl-9 text-sm outline-none focus:border-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        Search
                    </button>

                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm('');

                                router.get('/products', {}, {
                                    preserveState: true,
                                    preserveScroll: true,
                                    replace: true,
                                });
                            }}
                            className="rounded-md border border-sidebar-border px-3 py-2 text-sm hover:bg-muted"
                        >
                            Clear
                        </button>
                    )}
                </form>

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
                                    <th className="px-4 py-4 font-medium">Actions</th>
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
                                                {formatDate(product.last_ordered_at)}
                                            </td>

                                            {/* Actions */}
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3">
                                                    <Link
                                                        href={`/products/${product.id}/edit`}
                                                        className="font-medium text-blue-500 hover:text-blue-600"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(product.id, product.name)
                                                        }
                                                        className="font-medium text-red-500 hover:text-red-600"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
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
