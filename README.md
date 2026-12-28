# Product Listing Page

A responsive product grid with a category filter, infinite scroll and a promo banner. Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Products come from the [Fake Store API](https://fakestoreapi.com/products).

## How to run it

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                                |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Starts the development server               |
| `npm run build` | Creates a production build                  |
| `npm run start` | Runs the production build (run build first) |
| `npm run lint`  | Runs ESLint                                 |

There are no environment variables. The build doesn't call the API, but the running app needs internet access to load products.

## Structure

```text
src/
├── app/                    Pages and routes
│   ├── layout.tsx          Root layout and page title
│   ├── page.tsx            Loads the products on the server
│   ├── error.tsx           Error page with a "Try again" button
│   └── globals.css         Tailwind and base styles
├── components/             Reusable UI
│   ├── ProductListing.tsx  Filter and infinite scroll state
│   ├── CategoryFilter.tsx  Category dropdown and Clear filters button
│   ├── ProductGrid.tsx     Places the product tiles and rich blocks
│   ├── ProductTile.tsx     One product
│   ├── RichContent.tsx     Picks the component for a rich block
│   └── PromoBanner.tsx     The promo banner
├── config/
│   └── richBlocks.ts       Which blocks appear in the grid, and where
├── lib/
│   └── products.ts         Fetches the products
└── types/                  TypeScript types
    ├── product.ts
    └── richBlock.ts
```

## How it works

- **Server:** `page.tsx` gets all the products with `getProducts()`. The result is cached with Next.js's `hours` profile, so the API isn't called on every visit.
- **Client:** `ProductListing` filters that list in the browser and shows 8 products at a time.
- **Images:** `next.config.ts` only allows images from `https://fakestoreapi.com/img/`.

If you change the number of columns in `ProductGrid.tsx`, update `IMAGE_SIZES` in `ProductTile.tsx` to match.

## Move the banner

Change `afterRow` in `src/config/richBlocks.ts`:

```ts
{
  type: "promoBanner",
  afterRow: 3, // now shows after the third row of products
  title: "Discover more products",
},
```

- `afterRow` counts rows of products, so it works for 2, 3 and 4 columns.
- If there are fewer rows than `afterRow`, the banner shows after the last product.
- If you add more than one block, list them in `afterRow` order.

## Add a new block type

This example adds a simple text block.

1. Add its type to `src/types/richBlock.ts`:

   ```ts
   type TextBlock = {
     type: "text";
     afterRow: number;
     text: string;
   };

   export type RichBlock = PromoBannerBlock | TextBlock;
   ```

2. Create the component in `src/components/TextContent.tsx`:

   ```tsx
   type TextContentProps = {
     text: string;
   };

   export function TextContent({ text }: TextContentProps) {
     return <p className="py-4 text-center">{text}</p>;
   }
   ```

3. Import it in `src/components/RichContent.tsx` and add a `case`. TypeScript reports an error if you forget the `case`:

   ```tsx
   case "text":
     return <TextContent text={block.text} />;
   ```

4. Add the block to `src/config/richBlocks.ts`:

   ```ts
   {
     type: "text",
     afterRow: 4,
     text: "Free delivery on all orders",
   },
   ```

`ProductGrid.tsx` doesn't need to change.
