import { Tabs as TabsPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type PrimitiveTabsContentProps = React.ComponentProps<typeof TabsPrimitive.Content>;

export type TabsContentProps = Omit<PrimitiveTabsContentProps, "forceMount"> & {
  /**
   * Shows the panel while the `TabsTrigger` with the same `value` is active.
   */
  value: PrimitiveTabsContentProps["value"];
  /**
   * Keeps the panel rendered and visible while its tab is inactive, so you can hide it yourself, for example to keep
   * its state or animate it.
   */
  forceMount?: PrimitiveTabsContentProps["forceMount"];
};

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      className={cn("flex-1 text-sm outline-none", className)}
      data-slot="tabs-content"
      {...props}
    />
  );
}
