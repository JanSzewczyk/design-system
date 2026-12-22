import * as React from "react";

import { cn } from "~/utils";

export type KbdGroupProps = React.ComponentProps<"div">;

/** @deprecated Applies to the type only, not to the component: use `KbdGroupProps`. */
export type KbdGroup = KbdGroupProps;

/**
 * A row of keyboard keys that belong together.
 *
 * @summary Groups the keys of one shortcut, or several shortcuts, in a row.
 */
export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <kbd className={cn("inline-flex items-center gap-1", className)} data-slot="kbd-group" {...props} />;
}
