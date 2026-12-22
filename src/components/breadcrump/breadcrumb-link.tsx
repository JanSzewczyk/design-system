import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type BreadcrumbLinkProps = React.ComponentProps<"a"> & {
  /**
   * Renders the single child element, such as a router link, with the link's styles instead of an `a`.
   * @default false
   */
  asChild?: boolean;
};

export function BreadcrumbLink({ asChild, className, ...props }: BreadcrumbLinkProps) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp className={cn("hover:text-foreground transition-colors", className)} data-slot="breadcrumb-link" {...props} />
  );
}
