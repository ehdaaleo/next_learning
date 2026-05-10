
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import Search from "@/components/search";
import { getProducts } from "@/lib/api";
import { PRODUCTS_LIMIT } from "@/lib/constants";
import { redirect } from "next/navigation";

export const revalidate = 60;

type ProductsPageProps = {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
};

function getPage(value?: string) {
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query?.trim() ?? "";
  const currentPage = getPage(resolvedSearchParams?.page);
  const data = await getProducts({ query, page: currentPage, limit: PRODUCTS_LIMIT });
  const totalPages = Math.max(1, Math.ceil(data.total / data.limit));

  if (data.total > 0 && currentPage > totalPages) {
    const params = new URLSearchParams();

    if (query) {
      params.set("query", query);
    }

    if (totalPages > 1) {
      params.set("page", String(totalPages));
    }

    redirect(params.toString() ? `/?${params.toString()}` : "/");
  }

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
        <Search initialQuery={query} />
      </section>

      {data.products.length ? (
        <section className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : (
        <section className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-slate-950">No products found</h2>
          <p className="mt-2 text-sm text-slate-600">Try another search term.</p>
        </section>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </main>
  );
}
