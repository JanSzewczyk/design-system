import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

export type DialogTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger> & {
  /**
   * Makes the single child element, such as a `Button`, the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: boolean;
};

export function DialogTrigger({ ...props }: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}
