import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;

/**
 * A window overlaid on the page that makes the content underneath inert.
 *
 * @summary Shows a focused task, such as a form, that the user completes or dismisses before returning to the page.
 */
export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}
