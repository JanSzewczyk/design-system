import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type AttachmentTriggerProps = React.ComponentProps<"button"> & {
  /**
   * Renders the child element (a link, a dialog trigger) in place of the `<button>`.
   * @default false
   */
  asChild?: boolean;
};

export function AttachmentTrigger({ className, asChild = false, type, ...props }: AttachmentTriggerProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      className={cn("absolute inset-0 z-10 outline-none", className)}
      data-slot="attachment-trigger"
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  );
}
