import * as React from "react";

import { cn } from "~/utils";

import { cardVariants } from "./card.styles";
import { type CardSizeType } from "./card.types";

export type CardProps = React.ComponentProps<"div"> & {
  /**
   * Spacing preset: sets `--card-spacing` to 16px (`default`) or 12px (`sm`).
   * For any other value, override the variable through `className`, e.g. `[--card-spacing:--spacing(6)]`.
   * @default "default"
   */
  size?: CardSizeType;
};

export function Card({ className, size = "default", ...props }: CardProps) {
  return <div className={cn(cardVariants({ size }), className)} data-size={size} data-slot="card" {...props} />;
}
