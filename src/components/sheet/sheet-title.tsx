import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type SheetTitleProps = React.ComponentProps<typeof SheetPrimitive.Title>;

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <SheetPrimitive.Title
      className={cn("text-foreground text-base font-medium", className)}
      data-slot="sheet-title"
      {...props}
    />
  );
}
