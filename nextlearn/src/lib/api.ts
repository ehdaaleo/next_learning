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

export async function getProducts() {
  return request<ProductsResponse>(`/products?limit=${PRODUCTS_LIMIT}`);
}

export async function getProduct(id: string) {
  return request<Product>(`/products/${id}`);
}

export { ApiError };
