import { Suspense } from "react";
import { connection } from "next/server";
import { ProductListing } from "@/components/ProductListing";
import { getProducts } from "@/lib/products";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Product Listing Page</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <Products />
      </Suspense>
    </main>
  );
}

async function Products() {
  // Wait for a real request, so the build never calls the API.
  await connection();
  const products = await getProducts();

  return <ProductListing products={products} />;
}
