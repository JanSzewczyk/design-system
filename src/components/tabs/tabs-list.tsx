import { Tabs as TabsPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { tabsListVariants } from "./tabs-list.styles";
import { type TabsListVariantType } from "./tabs-list.types";

type PrimitiveTabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;

export type TabsListProps = PrimitiveTabsListProps & {
  /**
   * Visual style of the list: a filled bar, or text with a line at the active tab.
   * @default "default"
   */
  variant?: TabsListVariantType;
  /**
   * Moves focus from the last tab back to the first with the arrow keys, and the other way.
   * @default true
   */
  loop?: PrimitiveTabsListProps["loop"];
};

export function TabsList({ className, variant = "default", ...props }: TabsListProps) {
  return (
    <TabsPrimitive.List
      className={cn(tabsListVariants({ variant }), className)}
      data-slot="tabs-list"
      data-variant={variant}
      {...props}
    />
  );
}
