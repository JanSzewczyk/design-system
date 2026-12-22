import { AlertDialog as ReactAlertDialog } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type OverlayPrimitiveProps = React.ComponentProps<typeof ReactAlertDialog.Overlay>;

export type AlertDialogOverlayProps = OverlayPrimitiveProps & {
  /**
   * Keeps the overlay mounted while the dialog is closed, to control its animation from outside.
   */
  forceMount?: OverlayPrimitiveProps["forceMount"];
  /**
   * Renders the single child element with the overlay's styles and props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function AlertDialogOverlay({ className, ...props }: AlertDialogOverlayProps) {
  return (
    <ReactAlertDialog.Overlay
      className={cn(
        "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=closed]:animate-out data-[state=open]:animate-in fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      data-slot="alert-dialog-overlay"
      {...props}
    />
  );
}
