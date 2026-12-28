import Image from "next/image";
import type { Product } from "@/types/product";

// Matches the grid: 2 columns, 3 from 768px, 4 from 1024px, full page width at 1280px.
const IMAGE_SIZES =
  "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

type ProductTileProps = {
  product: Product;
};

export function ProductTile({ product }: ProductTileProps) {
  const { title, price, image, rating } = product;

  return (
    <article className="flex h-full flex-col gap-2 rounded border border-gray-300 p-3">
      <div className="relative aspect-square rounded bg-white">
        <Image
          src={image}
          alt={title}
          fill
          sizes={IMAGE_SIZES}
          className="object-contain p-2"
        />
      </div>
      <h2 className="line-clamp-2 text-sm font-medium">{title}</h2>
      <p className="font-bold">${price.toFixed(2)}</p>
      <p className="text-sm">
        <span aria-hidden="true">★</span>
        <span className="sr-only">Rating:</span> {rating.rate} ({rating.count})
      </p>
      <button
        type="button"
        className="mt-auto cursor-pointer rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </article>
  );
}
