import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

import { dialogContentVariants } from "./dialog-content.styles";
import { type DialogContentWidth } from "./dialog-content.types";
import { DialogOverlay } from "./dialog-overlay";
import { DialogPortal } from "./dialog-portal";

type ContentPrimitiveProps = React.ComponentProps<typeof DialogPrimitive.Content>;

export type DialogContentProps = ContentPrimitiveProps & {
  /**
   * Width of the dialog. It never exceeds the screen width minus a small gap; `full` always takes all of it.
   * @default "md"
   */
  width?: DialogContentWidth;
  /**
   * Shows an X button in the top corner that closes the dialog.
   * @default false
   */
  showCloseButton?: boolean;
  /**
   * Called when focus moves into the dialog on open. Call `event.preventDefault()` to focus something else than the
   * first focusable element.
   */
  onOpenAutoFocus?: ContentPrimitiveProps["onOpenAutoFocus"];
  /**
   * Called when focus returns to the trigger on close. Call `event.preventDefault()` to focus something else.
   */
  onCloseAutoFocus?: ContentPrimitiveProps["onCloseAutoFocus"];
  /**
   * Called when the user presses Escape. Call `event.preventDefault()` to keep the dialog open.
   */
  onEscapeKeyDown?: ContentPrimitiveProps["onEscapeKeyDown"];
  /**
   * Called when the user presses the pointer outside the dialog. Call `event.preventDefault()` to keep it open.
   */
  onPointerDownOutside?: ContentPrimitiveProps["onPointerDownOutside"];
  /**
   * Called when the pointer or focus lands outside the dialog. Call `event.preventDefault()` to keep it open.
   */
  onInteractOutside?: ContentPrimitiveProps["onInteractOutside"];
};

export function DialogContent({
  className,
  children,
  width = "md",
  showCloseButton = false,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(dialogContentVariants({ width }), className)}
        data-slot="dialog-content"
        data-width={width}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close asChild data-slot="dialog-close">
            <Button className="absolute end-2 top-2" size="icon-sm" variant="ghost">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}
