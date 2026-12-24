import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

export type DialogCloseProps = React.ComponentProps<typeof DialogPrimitive.Close> & {
  /**
   * Makes the single child element, such as a `Button`, close the dialog instead of a plain `button`.
   * @default false
   */
  asChild?: boolean;
};

export function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}
