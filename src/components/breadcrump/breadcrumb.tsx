import * as React from "react";

import { cn } from "~/utils";

/**
 * A list of links to the pages above the current one in the site hierarchy.
 *
 * @summary Shows the user where they are and lets them go back up the hierarchy.
 */
export function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" className={cn(className)} data-slot="breadcrumb" {...props} />;
}
