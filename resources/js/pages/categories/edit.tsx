import { Head, Link, useForm } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    is_active: boolean;
};

type Props = {
    category: Category;
};

export default function CategoriesEdit({ category }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name,
        slug: category.slug,
        description: category.description ?? '',
        image: category.image ?? '',
        is_active: category.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/categories/${category.id}`);
    };

    return (
        <>
            <Head title="Edit Category" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <Link
                        href="/categories"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        ← Back to Categories
                    </Link>

                    <h1 className="mt-3 text-2xl font-semibold">
                        Edit Category
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Update category information.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-2xl space-y-5 rounded-xl border p-6"
                >
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.name && (
                            <p className="text-sm text-red-500">{errors.name}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Slug</label>
                        <input
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.slug && (
                            <p className="text-sm text-red-500">{errors.slug}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            rows={4}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.description && (
                            <p className="text-sm text-red-500">{errors.description}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Image URL</label>
                        <input
                            value={data.image}
                            onChange={(e) => setData('image', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.image && (
                            <p className="text-sm text-red-500">{errors.image}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                        />
                        <label className="text-sm font-medium">Active category</label>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link
                            href="/categories"
                            className="rounded-md border px-4 py-2 text-sm"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Update Category'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}