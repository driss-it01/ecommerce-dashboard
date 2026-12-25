import { Head, Link, useForm } from '@inertiajs/react';

export default function CategoriesCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        description: '',
        image: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/categories');
    };

    return (
        <>
            <Head title="Create Category" />

            <div className="flex flex-col gap-6 p-6">
                {/* Header */}
                <div>
                    <Link
                        href="/categories"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        ← Back to Categories
                    </Link>

                    <h1 className="mt-3 text-2xl font-bold tracking-tight">
                        Create Category
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Add a new category to organize your products.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="max-w-2xl space-y-6 rounded-xl border border-sidebar-border p-6"
                >
                    {/* Name */}
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                            Category Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            placeholder="e.g. Electronics"
                        />

                        {errors.name && (
                            <p className="text-sm text-red-500">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Slug */}
                    <div className="space-y-2">
                        <label htmlFor="slug" className="text-sm font-medium">
                            Slug
                        </label>

                        <input
                            id="slug"
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            placeholder="e.g. electronics"
                        />

                        {errors.slug && (
                            <p className="text-sm text-red-500">
                                {errors.slug}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label
                            htmlFor="description"
                            className="text-sm font-medium"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                            rows={4}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            placeholder="Describe this category..."
                        />

                        {errors.description && (
                            <p className="text-sm text-red-500">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    {/* Image */}
                    <div className="space-y-2">
                        <label htmlFor="image" className="text-sm font-medium">
                            Image URL
                        </label>

                        <input
                            id="image"
                            type="text"
                            value={data.image}
                            onChange={(e) => setData('image', e.target.value)}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            placeholder="https://example.com/image.jpg"
                        />

                        {errors.image && (
                            <p className="text-sm text-red-500">
                                {errors.image}
                            </p>
                        )}
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-3">
                        <input
                            id="is_active"
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) =>
                                setData('is_active', e.target.checked)
                            }
                            className="h-4 w-4"
                        />

                        <label htmlFor="is_active" className="text-sm font-medium">
                            Active Category
                        </label>
                    </div>

                    {errors.is_active && (
                        <p className="text-sm text-red-500">
                            {errors.is_active}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3 border-t border-sidebar-border pt-4">
                        <Link
                            href="/categories"
                            className="rounded-md border border-sidebar-border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Create Category'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}