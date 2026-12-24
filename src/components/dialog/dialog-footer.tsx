import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

export type DialogFooterProps = React.ComponentProps<"div"> & {
  /**
   * Adds an outline "Close" button after the other actions.
   * @default false
   */
  showCloseButton?: boolean;
};

export function DialogFooter({ className, showCloseButton = false, children, ...props }: DialogFooterProps) {
  return (
    <div
      className={cn(
        "bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b border-t p-4 sm:flex-row sm:justify-end",
        className
      )}
      data-slot="dialog-footer"
      {...props}
    >
      {children}
      {showCloseButton ? (
        <DialogPrimitive.Close asChild data-slot="dialog-close">
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      ) : null}
    </div>
  );
}
