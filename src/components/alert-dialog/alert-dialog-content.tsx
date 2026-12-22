import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { alertDialogContentVariants } from "./alert-dialog-content.styles";
import { type AlertDialogContentSize } from "./alert-dialog-content.types";
import { AlertDialogOverlay } from "./alert-dialog-overlay";
import { AlertDialogPortal } from "./alert-dialog-portal";

type ContentPrimitiveProps = React.ComponentProps<typeof AlertDialogPrimitive.Content>;

export type AlertDialogContentProps = ContentPrimitiveProps & {
  /**
   * Maximum width and layout. `sm` stays narrow, centers the header and puts the two buttons side by side.
   * @default "default"
   */
  size?: AlertDialogContentSize;
  /**
   * Called when focus moves into the dialog on open. Call `event.preventDefault()` to focus something else than
   * the cancel button.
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
};

export function AlertDialogContent({ className, size = "default", ...props }: AlertDialogContentProps) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        className={cn(alertDialogContentVariants({ size }), className)}
        data-size={size}
        data-slot="alert-dialog-content"
        {...props}
      />
    </AlertDialogPortal>
  );
}
