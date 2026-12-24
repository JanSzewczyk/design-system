import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

type PortalPrimitiveProps = React.ComponentProps<typeof DialogPrimitive.Portal>;

export type DialogPortalProps = PortalPrimitiveProps & {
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

export function DialogPortal(props: DialogPortalProps) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}
