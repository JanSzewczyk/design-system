import { Tabs as TabsPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type TabsRootProps = React.ComponentProps<typeof TabsPrimitive.Root>;

export type TabsProps = Omit<
  TabsRootProps,
  "value" | "defaultValue" | "onValueChange" | "orientation" | "dir" | "activationMode"
> & {
  /**
   * The `value` of the active tab. Update it in `onValueChange`.
   */
  value?: TabsRootProps["value"];
  /**
   * The `value` of the tab that is active at the start, when you do not control `value` yourself.
   */
  defaultValue?: TabsRootProps["defaultValue"];
  /**
   * Called with the `value` of the new tab when the user switches tabs.
   */
  onValueChange?: TabsRootProps["onValueChange"];
  /**
   * Direction the tabs are laid out in. `"vertical"` puts the list beside the panel and moves focus with the up and
   * down arrow keys instead of left and right.
   * @default "horizontal"
   */
  orientation?: TabsRootProps["orientation"];
  /**
   * Reading direction. In `"rtl"` the left and right arrow keys are swapped. Set it on `Tabs`: a `dir` on a parent
   * element is not read.
   * @default "ltr"
   */
  dir?: TabsRootProps["dir"];
  /**
   * When a tab activates: as soon as it gets focus (`automatic`), or on a click, Enter or Space (`manual`).
   * @default "automatic"
   */
  activationMode?: TabsRootProps["activationMode"];
};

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
