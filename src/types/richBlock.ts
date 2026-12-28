type PromoBannerBlock = {
  type: "promoBanner";
  afterRow: number;
  title: string;
};

// Add new block types to this union, e.g. PromoBannerBlock | VideoBlock.
export type RichBlock = PromoBannerBlock;
