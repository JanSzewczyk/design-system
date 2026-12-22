import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

export type SheetProps = React.ComponentProps<typeof SheetPrimitive.Root>;

/**
 * A dialog that slides in from an edge of the screen.
 *
 * @summary Shows a side panel with details, filters or a form while the page stays in view.
 */
export function Sheet(props: SheetProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}
