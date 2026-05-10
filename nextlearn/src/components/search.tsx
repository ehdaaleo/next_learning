"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useTransition } from "react";

export default function Search({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("query") ?? "").trim();
    const params = new URLSearchParams(searchParams.toString());

    if (query) {
      params.set("query", query);
    } else {
      params.delete("query");
    }

    params.delete("page");

    startTransition(() => {
      router.push(params.toString() ? `/?${params.toString()}` : "/");
    });
  }

  function clearSearch() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("query");
    params.delete("page");

    startTransition(() => {
      router.push(params.toString() ? `/?${params.toString()}` : "/");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:max-w-md sm:flex-row">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <input
        id="product-search"
        name="query"
        type="search"
        defaultValue={initialQuery}
        placeholder="Search products"
        className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isPending}
          className="min-h-11 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Search
        </button>
        {initialQuery ? (
          <button
            type="button"
            onClick={clearSearch}
            disabled={isPending}
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Clear
          </button>
        ) : null}
      </div>
    </form>
  );
}
