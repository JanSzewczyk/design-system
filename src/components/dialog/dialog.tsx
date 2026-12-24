import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

type DialogPrimitiveProps = React.ComponentProps<typeof DialogPrimitive.Root>;

export type DialogProps = DialogPrimitiveProps & {
  /**
   * Whether the dialog is open. Use it with `onOpenChange` to control the dialog.
   */
  open?: DialogPrimitiveProps["open"];
  /**
   * Whether the dialog is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: DialogPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the dialog asks to open or close.
   */
  onOpenChange?: DialogPrimitiveProps["onOpenChange"];
  /**
   * Blocks interaction with the rest of the page and hides it from screen readers while the dialog is open. With
   * `false` there is no overlay and the page stays usable.
   * @default true
   */
  modal?: DialogPrimitiveProps["modal"];
};

/**
 * A window overlaid on the page that makes the content underneath inert.
 *
 * @summary Shows a focused task, such as a form, that the user completes or dismisses before returning to the page.
 */
export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}
