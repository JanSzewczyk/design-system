import { XIcon } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

import { sheetContentVariants } from "./sheet-content.styles";
import { type SheetContentSide } from "./sheet-content.types";
import { SheetOverlay } from "./sheet-overlay";
import { SheetPortal } from "./sheet-portal";

type ContentPrimitiveProps = React.ComponentProps<typeof SheetPrimitive.Content>;

export type SheetContentProps = ContentPrimitiveProps & {
  /**
   * Edge of the screen the sheet slides in from.
   * @default "right"
   */
  side?: SheetContentSide;
  /**
   * Shows the X button in the top corner.
   * @default true
   */
  showCloseButton?: boolean;
  /**
   * Called when focus moves into the sheet on open. Call `event.preventDefault()` to focus something else than the
   * first focusable element.
   */
  onOpenAutoFocus?: ContentPrimitiveProps["onOpenAutoFocus"];
  /**
   * Called when focus returns to the trigger on close. Call `event.preventDefault()` to focus something else.
   */
  onCloseAutoFocus?: ContentPrimitiveProps["onCloseAutoFocus"];
  /**
   * Called when the user presses Escape. Call `event.preventDefault()` to keep the sheet open.
   */
  onEscapeKeyDown?: ContentPrimitiveProps["onEscapeKeyDown"];
  /**
   * Called when the user presses the pointer outside the sheet. Call `event.preventDefault()` to keep it open.
   */
  onPointerDownOutside?: ContentPrimitiveProps["onPointerDownOutside"];
  /**
   * Called when the pointer or focus goes outside the sheet. Call `event.preventDefault()` to keep it open.
   */
  onInteractOutside?: ContentPrimitiveProps["onInteractOutside"];
};

export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        className={cn(sheetContentVariants({ side }), className)}
        data-side={side}
        data-slot="sheet-content"
        {...props}
      >
        {children}
        {showCloseButton ? (
          <SheetPrimitive.Close asChild data-slot="sheet-close">
            <Button className="absolute end-3 top-3" size="icon-sm" variant="ghost">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </SheetPrimitive.Close>
        ) : null}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}
