import { AlertDialog as ReactAlertDialog } from "radix-ui";
import * as React from "react";

export type AlertDialogTriggerProps = React.ComponentProps<typeof ReactAlertDialog.Trigger> & {
  /**
   * Makes the single child element, such as a `Button`, the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: boolean;
};

export function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return <ReactAlertDialog.Trigger data-slot="alert-dialog-trigger" {...props} />;
}
