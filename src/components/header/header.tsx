import * as React from "react";

import { cn } from "~/utils";

import { headerVariants } from "./header.styles";
import { type HeaderVariantType } from "./header.types";

export type HeaderProps = React.ComponentProps<"header"> & {
  /**
   * Content of the bar, laid out in one vertically centred flex row, 64px high.
   */
  children?: React.ReactNode;
  /**
   * Replaces the default classes of the bar (sticky position, border, background and blur) instead of being merged with
   * them. The inner content area keeps its classes.
   */
  className?: string;
  /**
   * Controls the width constraint of the header's inner content area.
   *
   * - `"container"` – Constrains content to the responsive `container` max-width (default).
   * - `"full"` – Stretches content to the full viewport width with horizontal padding.
   *
   * @default "container"
   */
  variant?: HeaderVariantType;
};

/**
 * A sticky bar at the top of the page with a bottom border and a blurred background.
 *
 * @summary Holds the site's logo, main navigation and global actions.
 */
export function Header({ children, variant = "container", ...props }: HeaderProps) {
  return (
    <header
      className="border-border/40 bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur"
      data-slot="header"
      data-variant={variant}
      {...props}
    >
      <div className={cn(headerVariants({ variant }))}>{children}</div>
    </header>
  );
}
