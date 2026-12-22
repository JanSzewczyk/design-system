import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

type AlertDialogPrimitiveProps = React.ComponentProps<typeof AlertDialogPrimitive.Root>;

export type AlertDialogProps = AlertDialogPrimitiveProps & {
  /**
   * Whether the dialog is open. Use it with `onOpenChange` to control the dialog.
   */
  open?: AlertDialogPrimitiveProps["open"];
  /**
   * Whether the dialog is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: AlertDialogPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the dialog asks to open or close.
   */
  onOpenChange?: AlertDialogPrimitiveProps["onOpenChange"];
};

/**
 * A modal dialog that interrupts the user and waits for an answer before anything else can happen.
 *
 * @summary Confirms a destructive or irreversible action before it runs.
 */
export function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}
