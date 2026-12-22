import * as React from "react";

import { cn } from "~/utils";

export type KbdProps = React.ComponentProps<"kbd">;

/**
 * Text styled as a keyboard key.
 *
 * @summary Shows a keyboard key or shortcut in text, a tooltip or a menu.
 */
export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        "bg-muted in-data-[slot=tooltip-content]:bg-background/20 font-code in-data-[slot=tooltip-content]:text-background text-muted-foreground dark:in-data-[slot=tooltip-content]:bg-background/10 pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded px-1 text-xs font-medium select-none [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      data-slot="kbd"
      {...props}
    />
  );
}
