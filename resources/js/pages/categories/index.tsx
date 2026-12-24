
import { Head, Link } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    is_active: boolean;
    products_count: number;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedCategories = {
    data: Category[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
};

type CategoriesProps = {
    categories: PaginatedCategories;
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-MA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

export default function CategoriesIndex({
    categories,
}: CategoriesProps) {
    return (
        <>
            <Head title="Categories" />

            <div className="flex flex-col gap-6 p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Categories
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage and organize your product categories.
                        </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Total categories: {categories.total}
                    </div>
                </div>

                {/* Categories Table */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="px-4 py-4 font-medium">
                                        Category
                                    </th>
                                    <th className="px-4 py-4 font-medium">
                                        Description
                                    </th>
                                    <th className="px-4 py-4 font-medium">
                                        Products
                                    </th>
                                    <th className="px-4 py-4 font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-4 font-medium">
                                        Created
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-sidebar-border">
                                {categories.data.length > 0 ? (
                                    categories.data.map((category) => (
                                        <tr
                                            key={category.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-4">
                                                <div className="font-medium">
                                                    {category.name}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {category.slug}
                                                </div>
                                            </td>

                                            <td className="max-w-xs px-4 py-4 text-muted-foreground">
                                                <span className="line-clamp-2">
                                                    {category.description || 'N/A'}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4">
                                                {category.products_count}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                                                        category.is_active
                                                            ? 'bg-green-500/10 text-green-600'
                                                            : 'bg-muted text-muted-foreground'
                                                    }`}
                                                >
                                                    {category.is_active
                                                        ? 'Active'
                                                        : 'Inactive'}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-muted-foreground">
                                                {formatDate(category.created_at)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            No categories found.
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
                        Showing {categories.from ?? 0} to {categories.to ?? 0} of{' '}
                        {categories.total} categories
                    </p>

                    <div className="flex flex-wrap items-center gap-1">
                        {categories.links.map((link, index) => {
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
