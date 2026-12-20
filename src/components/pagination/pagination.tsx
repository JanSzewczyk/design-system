import * as React from "react";

import { cn } from "~/utils";

export type PaginationProps = React.ComponentProps<"nav">;

/**
 * Navigation between the pages of a paged list, with previous, next and page links.
 *
 * @summary Lets the user move between the pages of a long list or table.
 */
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      data-slot="pagination"
      role="navigation"
      {...props}
    />
  );
}
