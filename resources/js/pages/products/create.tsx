
import { Head, Link, useForm } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
};

type Props = {
    categories: Category[];
};

export default function ProductsCreate({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        name: '',
        slug: '',
        sku: '',
        description: '',
        price: '',
        compare_at_price: '',
        stock: '0',
        image: '',
        status: 'active',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/products');
    };

    return (
        <>
            <Head title="Create Product" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <Link
                        href="/products"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        ← Back to Products
                    </Link>

                    <h1 className="mt-3 text-2xl font-semibold">
                        Create Product
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Add a new product to your store.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl space-y-5 rounded-xl border p-6"
                >
                    {/* Category */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <select
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        >
                            <option value="">Select a category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && (
                            <p className="text-sm text-red-500">{errors.category_id}</p>
                        )}
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Product Name</label>
                        <input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>

                    {/* Slug and SKU */}
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Slug</label>
                            <input
                                value={data.slug}
                                onChange={(e) => setData('slug', e.target.value)}
                                className="w-full rounded-md border bg-background px-3 py-2"
                            />
                            {errors.slug && <p className="text-sm text-red-500">{errors.slug}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">SKU</label>
                            <input
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value)}
                                className="w-full rounded-md border bg-background px-3 py-2"
                            />
                            {errors.sku && <p className="text-sm text-red-500">{errors.sku}</p>}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.description && (
                            <p className="text-sm text-red-500">{errors.description}</p>
                        )}
                    </div>

                    {/* Prices and Stock */}
                    <div className="grid gap-5 sm:grid-cols-3">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Price</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full rounded-md border bg-background px-3 py-2"
                            />
                            {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Compare at Price</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.compare_at_price}
                                onChange={(e) => setData('compare_at_price', e.target.value)}
                                className="w-full rounded-md border bg-background px-3 py-2"
                            />
                            {errors.compare_at_price && (
                                <p className="text-sm text-red-500">{errors.compare_at_price}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Stock</label>
                            <input
                                type="number"
                                min="0"
                                value={data.stock}
                                onChange={(e) => setData('stock', e.target.value)}
                                className="w-full rounded-md border bg-background px-3 py-2"
                            />
                            {errors.stock && <p className="text-sm text-red-500">{errors.stock}</p>}
                        </div>
                    </div>

                    {/* Image */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Image URL</label>
                        <input
                            value={data.image}
                            onChange={(e) => setData('image', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        />
                        {errors.image && <p className="text-sm text-red-500">{errors.image}</p>}
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Status</label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2"
                        >
                            <option value="active">Active</option>
                            <option value="draft">Draft</option>
                            <option value="archived">Archived</option>
                        </select>
                        {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <Link
                            href="/products"
                            className="rounded-md border px-4 py-2 text-sm"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
