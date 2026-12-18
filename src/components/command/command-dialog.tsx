import * as React from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "~/components/dialog";
import { cn } from "~/utils";

import { Command } from "./command";

export type CommandDialogProps = React.ComponentProps<typeof Dialog> & {
  /**
   * Class names added to the dialog content.
   */
  className?: string;
  /**
   * Description announced by screen readers when the dialog opens. Not shown on screen.
   * @default "Search for a command to run..."
   */
  description?: string;
  /**
   * Shows the close button in the corner of the dialog.
   * @default false
   */
  showCloseButton?: boolean;
  /**
   * Name announced by screen readers when the dialog opens. Not shown on screen.
   * @default "Command Palette"
   */
  title?: string;
};

export function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("top-1/3 translate-y-0 gap-0 overflow-hidden rounded-xl! p-0", className)}
        showCloseButton={showCloseButton}
      >
        <Command>{children}</Command>
      </DialogContent>
    </Dialog>
  );
}
