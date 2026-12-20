import * as React from "react";

/**
 * A list of links to the pages above the current one in the site hierarchy.
 *
 * @summary Shows the user where they are and lets them go back up the hierarchy.
 */
export function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}
