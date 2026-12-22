import { ChevronLeftIcon } from "lucide-react";
import * as React from "react";

import { cn } from "~/utils";

import { PaginationLink } from "./pagination-link";

export type PaginationPreviousProps = Omit<React.ComponentProps<typeof PaginationLink>, "asChild" | "size"> & {
  /**
   * Visible label, hidden on narrow screens. Set `aria-label` as well when you translate it.
   * @default "Previous"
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

export function PaginationPrevious({ className, text = "Previous", ...props }: PaginationPreviousProps) {
  return (
    <PaginationLink aria-label="Go to previous page" className={cn("pl-1.5!", className)} size="default" {...props}>
      <ChevronLeftIcon className="rtl:rotate-180" data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}
