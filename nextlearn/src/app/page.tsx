
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export const revalidate = 60;

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Welcome to our shopping website</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Products list</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Browse products 
          </p>
        </div>
  
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
