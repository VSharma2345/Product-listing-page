import type { ReactElement } from "react";
import { PromoBanner } from "@/components/PromoBanner";
import type { RichBlock } from "@/types/richBlock";

type RichContentProps = {
  block: RichBlock;
};

// The return type makes TypeScript report an error if a block type has no case.
export function RichContent({ block }: RichContentProps): ReactElement {
  switch (block.type) {
    case "promoBanner":
      return <PromoBanner title={block.title} />;
  }
}
