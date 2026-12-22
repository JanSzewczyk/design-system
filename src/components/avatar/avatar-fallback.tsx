import { Avatar as AvatarPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type AvatarFallbackPrimitiveProps = React.ComponentProps<typeof AvatarPrimitive.Fallback>;

export type AvatarFallbackProps = AvatarFallbackPrimitiveProps & {
  /**
   * Milliseconds to wait before the fallback shows, so it does not flash when the image loads quickly.
   */
  delayMs?: AvatarFallbackPrimitiveProps["delayMs"];
};

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        "bg-muted text-muted-foreground flex size-full items-center justify-center rounded-[inherit] text-sm group-data-[size=sm]/avatar:text-xs",
        className
      )}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}
