import * as React from "react";

import { cn } from "~/utils";

export type DropdownMenuShortcutProps = React.ComponentProps<"span">;

/** Shows a keyboard shortcut at the end of an item. It does not bind the keys. */
export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <span
      className={cn(
        "text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground ms-auto text-xs tracking-widest",
        className
      )}
      data-slot="dropdown-menu-shortcut"
      {...props}
    />
  );
}
