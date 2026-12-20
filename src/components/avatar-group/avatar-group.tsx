import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";
import { avatarGroupVariants } from "./avatar-group.styles";
import { type AvatarGroupDirType, type AvatarGroupOrientationType } from "./avatar-group.types";
import { AvatarGroupItem } from "./avatar-group-item";

export type AvatarGroupProps = Omit<React.ComponentProps<"div">, "dir"> & {
  /**
   * Axis the avatars are stacked along.
   * @default "horizontal"
   */
  orientation?: AvatarGroupOrientationType;
  /**
   * Direction the avatars are stacked in. Only affects the stacking order, it is not forwarded to the DOM.
   * @default "ltr"
   */
  dir?: AvatarGroupDirType;
  /**
   * Width and height of every item in pixels. Also sets the width of the cut-out between overlapping items.
   * @default 40
   */
  size?: number;
  /**
   * Maximum number of items rendered, the overflow item included. Extra items are replaced by an overflow count.
   */
  max?: number;
  /**
   * Reverses which item overlaps its neighbour.
   * @default false
   */
  reverse?: boolean;
  /**
   * Renders a custom overflow item. Receives the number of hidden items.
   */
  renderOverflow?: (count: number) => React.ReactNode;
  /**
   * Renders the group as its child element, merging props onto it.
   */
  asChild?: boolean;
};

export function AvatarGroup({
  orientation = "horizontal",
  dir = "ltr",
  size = 40,
  max,
  asChild,
  reverse = false,
  renderOverflow,
  className,
  children,
  ...props
}: AvatarGroupProps) {
  const childrenArray = React.Children.toArray(children).filter(React.isValidElement);
  const itemCount = childrenArray.length;
  const shouldTruncate = max && itemCount > max;
  const visibleItems = shouldTruncate ? childrenArray.slice(0, max - 1) : childrenArray;
  const overflowCount = shouldTruncate ? itemCount - (max - 1) : 0;
  const totalRenderedItems = shouldTruncate ? max : itemCount;

  const RootPrimitive = asChild ? Slot.Root : "div";

  return (
    <RootPrimitive
      data-orientation={orientation}
      data-slot="avatar-group"
      {...props}
      className={cn(avatarGroupVariants({ dir, orientation }), className)}
    >
      {visibleItems.map((child, index) => (
        <AvatarGroupItem
          child={child}
          dir={dir}
          index={index}
          itemCount={totalRenderedItems}
          // biome-ignore lint/suspicious/noArrayIndexKey: children are positional and have no stable id
          key={index}
          orientation={orientation}
          reverse={reverse}
          size={size}
        />
      ))}
      {shouldTruncate && (
        <AvatarGroupItem
          child={
            renderOverflow ? (
              renderOverflow(overflowCount)
            ) : (
              <div className="bg-muted text-muted-foreground inline-flex size-full items-center justify-center rounded text-xs font-medium">
                +{overflowCount}
              </div>
            )
          }
          dir={dir}
          index={visibleItems.length}
          itemCount={totalRenderedItems}
          key="overflow"
          orientation={orientation}
          reverse={reverse}
          size={size}
        />
      )}
    </RootPrimitive>
  );
}
