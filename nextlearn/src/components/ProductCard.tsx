import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatCurrency, getDiscountedPrice } from "@/utils/helpers";

export default function ProductCard({ product }: { product: Product }) {
  const salePrice = getDiscountedPrice(product.price, product.discountPercentage);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group grid overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md"
    >
      <div className="relative aspect-square bg-slate-100">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 220px"
          className="object-contain p-5 transition group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white">
          {product.discountPercentage.toFixed(0)}% off
        </span>
      </div>
      <div className="grid gap-3 p-4">
        <div>
          <h2 className="line-clamp-1 text-sm font-semibold text-slate-950">{product.title}</h2>
          <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
            {product.description}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-base font-bold text-slate-950">{formatCurrency(salePrice)}</p>
            <p className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</p>
          </div>
          <span className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
