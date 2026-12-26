import { Head, Link, router } from '@inertiajs/react';
import { CheckCircle2 , Search } from 'lucide-react';
import  { useState } from 'react';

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
    search: string;
    flash: {
        success?: string | null; 
        error?: string | null;
    };
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-MA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

export default function CategoriesIndex({
    categories, flash,search,
}: CategoriesProps) {
    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete "${name}"?`)) {
            router.delete(`/categories/${id}`, {
                preserveScroll: true,
            });
        }
    };
    const [searchTerm, setSearchTerm] = useState(search ?? '');
    return (
        <>
            <Head title="Categories" />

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
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Categories
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Manage and organize your product categories.
                        </p>
                    </div>
 
                   <div className="flex items-center gap-3">
                        <div className="text-sm text-muted-foreground">
                            Total categories: {categories.total}
                        </div>

                        <Link
                            href="/categories/create"
                            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                        >
                            + Add Category
                        </Link>
                    </div>
                </div>
                                                       {/* Search */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();

                            router.get(
                                '/categories',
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
                                placeholder="Search categories..."
                                className="w-full rounded-md border border-sidebar-border bg-background py-2 pr-3 pl-9 text-sm outline-none focus:border-primary"
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                            Search
                        </button>
                    </form>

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
                                    <th className="px-4 py-4 font-medium">
                                        Actions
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
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-4">
                                                    <Link
                                                        href={`/categories/${category.id}/edit`}
                                                        className="text-sm font-medium text-blue-500 transition-colors hover:text-blue-600 hover:underline"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(category.id, category.name)}
                                                        className="text-sm font-medium text-red-500 transition-colors hover:text-red-600 hover:underline"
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
