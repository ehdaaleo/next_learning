import Image from "next/image";
import { notFound } from "next/navigation";
import { ApiError, getProduct, getProducts } from "@/lib/api";
import type { Product } from "@/types/product";
import { formatCategory, formatCurrency, getDiscountedPrice } from "@/utils/helpers";

export const revalidate = 60;

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const data = await getProducts();

  return data.products.map((product) => ({
    id: product.id.toString(),
  }));
}

async function loadProduct(id: string): Promise<Product> {
  try {
    return await getProduct(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { id } = await params;
  const product = await loadProduct(id);
  const salePrice = getDiscountedPrice(product.price, product.discountPercentage);

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="grid gap-4">
        <div className="relative aspect-square rounded-lg bg-white">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-contain p-8"
          />
        </div>
        <div className="grid grid-cols-4 gap-3">
          {product.images.slice(0, 4).map((image) => (
            <div
              key={image}
              className="relative aspect-square rounded-md border border-slate-200 bg-white"
            >
              <Image
                src={image}
                alt={product.title}
                fill
                sizes="120px"
                className="object-contain p-3"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="grid content-start gap-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {formatCategory(product.category)}
          </span>
  
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">{product.title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
          <p className="mt-3 text-sm font-semibold text-emerald-700">
            Rating {product.rating.toFixed(1)}
          </p>
        </div>

        <div className="border-y border-slate-200 py-5">
          <p className="text-3xl font-bold text-slate-950">{formatCurrency(salePrice)}</p>
          <p className="mt-1 text-sm text-slate-500">
            <span className="line-through">{formatCurrency(product.price)}</span>{" "}
            <span>{product.discountPercentage.toFixed(0)}% off</span>
          </p>
        </div>

        <div className="grid gap-3 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-slate-950">Brand:</span>{" "}
            {product.brand ?? "Generic"}
          </p>
          <p>
            <span className="font-semibold text-slate-950">SKU:</span>{" "}
            {product.sku ?? `PRD-${product.id}`}
          </p>
          <p>
            <span className="font-semibold text-slate-950">Stock:</span> {product.stock} items left
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="rounded-md bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
            Buy Now
          </button>
          <button className="rounded-md border border-emerald-700 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}
