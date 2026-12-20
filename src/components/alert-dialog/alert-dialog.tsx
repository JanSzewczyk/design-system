import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

export type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive.Root>;

/**
 * A modal dialog that interrupts the user and waits for an answer before anything else can happen.
 *
 * @summary Confirms a destructive or irreversible action before it runs.
 */
export function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}
