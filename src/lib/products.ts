import { cacheLife } from "next/cache";
import type { Product } from "@/types/product";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch products (status ${response.status})`);
  }

  return response.json();
}
