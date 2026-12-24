import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

type SheetPrimitiveProps = React.ComponentProps<typeof SheetPrimitive.Root>;

export type SheetProps = SheetPrimitiveProps & {
  /**
   * Whether the sheet is open. Use it with `onOpenChange` to control the sheet.
   */
  open?: SheetPrimitiveProps["open"];
  /**
   * Whether the sheet is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: SheetPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the sheet asks to open or close.
   */
  onOpenChange?: SheetPrimitiveProps["onOpenChange"];
  /**
   * Blocks the rest of the page while the sheet is open: focus stays inside and screen readers see only the sheet.
   * With `false` the overlay is not rendered and the page stays interactive.
   * @default true
   */
  modal?: SheetPrimitiveProps["modal"];
};

/**
 * A dialog that slides in from an edge of the screen.
 *
 * @summary Shows a side panel with details, filters or a form while the page stays in view.
 */
export function Sheet(props: SheetProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}
