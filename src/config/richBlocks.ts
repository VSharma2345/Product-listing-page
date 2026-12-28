import type { RichBlock } from "@/types/richBlock";

// afterRow counts product rows. Keep blocks in afterRow order.
export const richBlocks: RichBlock[] = [
  {
    type: "promoBanner",
    afterRow: 2,
    title: "Discover more products",
  },
];
