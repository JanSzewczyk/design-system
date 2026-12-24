import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type OverlayPrimitiveProps = React.ComponentProps<typeof DialogPrimitive.Overlay>;

export type DialogOverlayProps = OverlayPrimitiveProps & {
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

export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      data-slot="dialog-overlay"
      {...props}
    />
  );
}
