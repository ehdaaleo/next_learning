import { API_BASE_URL, PRODUCTS_LIMIT, PRODUCTS_REVALIDATE_SECONDS } from "@/lib/constants";
import type { Product, ProductsResponse } from "@/types/product";

class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    next: { revalidate: PRODUCTS_REVALIDATE_SECONDS, ...init?.next },
  });

  if (!response.ok) {
    throw new ApiError("Unable to load data from DummyJSON.", response.status);
  }

  return response.json() as Promise<T>;
}

export async function getProducts({
  query = "",
  page = 1,
  limit = PRODUCTS_LIMIT,
}: {
  query?: string;
  page?: number;
  limit?: number;
} = {}) {
  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, limit);
  const skip = (safePage - 1) * safeLimit;
  const params = new URLSearchParams({
    limit: String(safeLimit),
    skip: String(skip),
  });
  const trimmedQuery = query.trim();

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
    return request<ProductsResponse>(`/products/search?${params.toString()}`);
  }

  return request<ProductsResponse>(`/products?${params.toString()}`);
}

export async function getProduct(id: string) {
  return request<Product>(`/products/${id}`);
}

export { ApiError };
