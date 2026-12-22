import { ChevronRightIcon } from "lucide-react";
import * as React from "react";

import { cn } from "~/utils";

import { PaginationLink } from "./pagination-link";

export type PaginationNextProps = Omit<React.ComponentProps<typeof PaginationLink>, "asChild" | "size"> & {
  /**
   * Visible label, hidden on narrow screens. Set `aria-label` as well when you translate it.
   * @default "Next"
   */
  text?: string;
  /**
   * Height and padding of the link.
   * @default "default"
   */
  size?: React.ComponentProps<typeof PaginationLink>["size"];
  /**
   * Not supported here: the link renders its own icon and label, so setting it throws. Use `PaginationLink` with
   * `asChild` for a router link.
   * @default false
   */
  asChild?: React.ComponentProps<typeof PaginationLink>["asChild"];
};

export function PaginationNext({ className, text = "Next", ...props }: PaginationNextProps) {
  return (
    <PaginationLink aria-label="Go to next page" className={cn("pr-1.5!", className)} size="default" {...props}>
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon className="rtl:rotate-180" data-icon="inline-end" />
    </PaginationLink>
  );
}
