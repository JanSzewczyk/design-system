import * as React from "react";

import { cn } from "~/utils";

import { emptyMediaVariants } from "./empty-media.styles";
import { type EmptyMediaVariantType } from "./empty-media.types";

export type EmptyMediaProps = React.ComponentProps<"div"> & {
  /**
   * How the media is framed: bare, or inside a muted icon box.
   * @default "default"
   */
  variant?: EmptyMediaVariantType;
};

export function EmptyMedia({ className, variant = "default", ...props }: EmptyMediaProps) {
  return (
    <div
      className={cn(emptyMediaVariants({ className, variant }))}
      data-slot="empty-icon"
      data-variant={variant}
      {...props}
    />
  );
}
