import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { PopoverContent } from "~/components/popover";
import { cn } from "~/utils";

import { COLOR_PICKER_CONTENT_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";

export type ColorPickerContentProps = React.ComponentProps<typeof PopoverContent> & {
  /**
   * Renders the single child element with the content's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function ColorPickerContent({ asChild, className, children, ...props }: ColorPickerContentProps) {
  const context = useColorPickerContext(COLOR_PICKER_CONTENT_NAME);

  if (context.inline) {
    const ContentPrimitive = asChild ? SlotPrimitive.Slot : "div";

    return (
      <ContentPrimitive
        data-slot="color-picker-content"
        {...props}
        className={cn("flex w-85 flex-col gap-4 p-4", className)}
      >
        {children}
      </ContentPrimitive>
    );
  }

  return (
    <PopoverContent
      asChild={asChild}
      data-slot="color-picker-content"
      {...props}
      className={cn("flex w-85 flex-col gap-4 p-4", className)}
    >
      {children}
    </PopoverContent>
  );
}
