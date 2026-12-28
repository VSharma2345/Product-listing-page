import { ProductTile } from "@/components/ProductTile";
import { RichContent } from "@/components/RichContent";
import { richBlocks } from "@/config/richBlocks";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductTile product={product} />
        </li>
      ))}
      {/* Each block gets its own full-width row and the tiles flow around it.
          Adding index makes room for the rows taken by earlier blocks. */}
      {richBlocks.map((block, index) => (
        <li
          key={`${block.type}-${block.afterRow}`}
          className="col-span-full"
          style={{ gridRow: block.afterRow + index + 1 }}
        >
          <RichContent block={block} />
        </li>
      ))}
    </ul>
  );
}
