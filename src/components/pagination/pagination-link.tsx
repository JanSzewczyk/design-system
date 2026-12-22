import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { type Button } from "../button";
import { buttonVariants } from "../button/button.styles";

export type PaginationLinkProps = {
  /**
   * Marks the link as the current page: outlines it and sets `aria-current="page"`.
   * @default false
   */
  isActive?: boolean;
  /**
   * Renders the single child element, such as a router link or a `Button`, with the link's styles instead of an `a`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Height and padding of the link. The `icon` sizes make a square link for a page number.
   * @default "icon"
   */
  size?: React.ComponentProps<typeof Button>["size"];
} & React.ComponentProps<"a">;

export function PaginationLink({
  className,
  isActive,
  asChild,
  size = "icon",
  children,
  ...props
}: PaginationLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  const variant = isActive ? "outline" : "ghost";

  return (
    <Comp
      aria-current={isActive ? "page" : undefined}
      className={cn(buttonVariants({ size, variant }), className)}
      data-active={isActive}
      data-size={size}
      data-slot="pagination-link"
      data-variant={variant}
      {...props}
    >
      {children}
    </Comp>
  );
}
