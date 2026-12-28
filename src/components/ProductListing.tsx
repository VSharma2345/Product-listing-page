"use client";

import { useEffect, useRef, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import type { Product } from "@/types/product";

const PRODUCTS_PER_LOAD = 8;
// Products are already in the browser, so pause briefly to let the loading line be seen.
const LOAD_DELAY_MS = 500;

type ProductListingProps = {
  products: Product[];
};

export function ProductListing({ products }: ProductListingProps) {
  // An empty selection means "All categories".
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_LOAD);
  const loadMoreRef = useRef<HTMLParagraphElement>(null);

  const categories = [...new Set(products.map((product) => product.category))];
  const filteredProducts =
    selectedCategories.length === 0
      ? products
      : products.filter((product) =>
          selectedCategories.includes(product.category),
        );
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  // An observer only reports changes, so if the line is still on screen after a
  // load it would stay silent. Observing again after each load or filter change
  // makes it report the current position, so loading never gets stuck.
  useEffect(() => {
    const loadMoreLine = loadMoreRef.current;
    if (!loadMoreLine) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.isIntersecting) {
        timer = setTimeout(() => {
          setVisibleCount((count) => count + PRODUCTS_PER_LOAD);
        }, LOAD_DELAY_MS);
      }
    });
    observer.observe(loadMoreLine);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [visibleCount, hasMore, selectedCategories]);

  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
    setVisibleCount(PRODUCTS_PER_LOAD);
  }

  function clearFilters() {
    setSelectedCategories([]);
    setVisibleCount(PRODUCTS_PER_LOAD);
  }

  return (
    <>
      <CategoryFilter
        categories={categories}
        selectedCategories={selectedCategories}
        onToggle={toggleCategory}
        onClear={clearFilters}
      />
      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ProductGrid products={visibleProducts} />
      )}
      {hasMore && (
        <p ref={loadMoreRef} className="py-6 text-center text-sm">
          Continue loading products
        </p>
      )}
    </>
  );
}
