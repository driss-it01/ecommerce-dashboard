
import { Head, Link, useForm } from '@inertiajs/react';

type Category = {
    id: number;
    name: string;
};

type Product = {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    sku: string;
    description: string | null;
    price: string | number;
    compare_at_price: string | number | null;
    stock: number;
    image: string | null;
    status: string;
};

type Props = {
    product: Product;
    categories: Category[];
};

export default function ProductsEdit({ product, categories }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        category_id: String(product.category_id),
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        description: product.description ?? '',
        price: String(product.price),
        compare_at_price: product.compare_at_price
            ? String(product.compare_at_price)
            : '',
        stock: String(product.stock),
        image: product.image ?? '',
        status: product.status,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/products/${product.id}`);
    };

    return (
        <>
            <Head title="Edit Product" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <Link
                        href="/products"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        ← Back to Products
                    </Link>

                    <h1 className="mt-3 text-2xl font-semibold">
                        Edit Product
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Update the information of {product.name}.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-3xl space-y-5 rounded-xl border p-6"
                >
                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Category
                        </label>
                        <select
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        >
                            <option value="">Select category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && (
                            <p className="mt-1 text-sm text-red-500">{errors.category_id}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Product Name
                        </label>
                        <input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Slug</label>
                        <input
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        />
                        {errors.slug && <p className="mt-1 text-sm text-red-500">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">SKU</label>
                        <input
                            value={data.sku}
                            onChange={(e) => setData('sku', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        />
                        {errors.sku && <p className="mt-1 text-sm text-red-500">{errors.sku}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Description
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                            rows={4}
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-500">{errors.description}</p>
                        )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Price</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full rounded-md border bg-background p-2"
                            />
                            {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Compare at Price
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.compare_at_price}
                                onChange={(e) => setData('compare_at_price', e.target.value)}
                                className="w-full rounded-md border bg-background p-2"
                            />
                            {errors.compare_at_price && (
                                <p className="mt-1 text-sm text-red-500">{errors.compare_at_price}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Stock</label>
                        <input
                            type="number"
                            min="0"
                            value={data.stock}
                            onChange={(e) => setData('stock', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        />
                        {errors.stock && <p className="mt-1 text-sm text-red-500">{errors.stock}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Image URL</label>
                        <input
                            value={data.image}
                            onChange={(e) => setData('image', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        />
                        {errors.image && <p className="mt-1 text-sm text-red-500">{errors.image}</p>}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Status</label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full rounded-md border bg-background p-2"
                        >
                            <option value="active">Active</option>
                            <option value="draft">Draft</option>
                            <option value="archived">Archived</option>
                        </select>
                        {errors.status && <p className="mt-1 text-sm text-red-500">{errors.status}</p>}
                    </div>

                    <div className="flex gap-3 pt-3">
                        <Link
                            href="/products"
                            className="rounded-md border px-4 py-2 text-sm"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Update Product'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
