import { AlertDialog as ReactAlertDialog } from "radix-ui";
import * as React from "react";

type PortalPrimitiveProps = React.ComponentProps<typeof ReactAlertDialog.Portal>;

export type AlertDialogPortalProps = PortalPrimitiveProps & {
  /**
   * Element the overlay and content are rendered into.
   * @default document.body
   */
  container?: PortalPrimitiveProps["container"];
  /**
   * Keeps the content mounted while the dialog is closed, to control its animation from outside.
   */
  forceMount?: PortalPrimitiveProps["forceMount"];
};

export function AlertDialogPortal(props: AlertDialogPortalProps) {
  return <ReactAlertDialog.Portal data-slot="alert-dialog-portal" {...props} />;
}
