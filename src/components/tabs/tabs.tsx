import { Tabs as TabsPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;

/**
 * A set of panels shown one at a time, chosen from a list of tabs.
 *
 * @summary Switches between related views of the same context without leaving the page.
 */
export function Tabs({ className, ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root
      className={cn("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", className)}
      data-slot="tabs"
      {...props}
    />
  );
}
