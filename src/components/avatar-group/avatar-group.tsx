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
   * Side the first avatar sits on: `ltr` starts on the left, `rtl` on the right. It does not follow the
   * surrounding text direction, so pass `rtl` in right-to-left layouts. It is not forwarded to the DOM.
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
   * Fractions are rounded down; a value below 1 shows every item.
   */
  max?: number;
  /**
   * Reverses which item overlaps its neighbour.
   * @default false
   */
  reverse?: boolean;
  /**
   * Renders a custom overflow item. Receives the number of hidden items. An element is used as the item,
   * any other content (text, a number) is wrapped in the default overflow item.
   */
  renderOverflow?(count: number): React.ReactNode;
  /**
   * Renders the group as its child element, merging props onto it. Pass a single element whose
   * children are the avatars.
   */
  asChild?: boolean;
};

/**
 * A row or column of overlapping avatars with an optional count of the hidden ones.
 *
 * @summary Stacks avatars with an overlap cut-out to show several people or items in a small space.
 */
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
  // With `asChild` the single child element is the root and its children are the items.
  const rootElement = asChild && React.isValidElement<{ children?: React.ReactNode }>(children) ? children : undefined;
  const childrenArray = React.Children.toArray(rootElement ? rootElement.props.children : children).filter(
    React.isValidElement
  );
  const itemCount = childrenArray.length;
  // Whole numbers from 1 up truncate; 0, negative, fractional-below-1 and NaN values show every item.
  const limit = max === undefined ? 0 : Math.floor(max);
  const shouldTruncate = limit > 0 && itemCount > limit;
  const visibleItems = shouldTruncate ? childrenArray.slice(0, limit - 1) : childrenArray;
  const overflowCount = shouldTruncate ? itemCount - (limit - 1) : 0;
  const totalRenderedItems = shouldTruncate ? limit : itemCount;

  const overflowContent = shouldTruncate
    ? renderOverflow
      ? renderOverflow(overflowCount)
      : `+${overflowCount}`
    : null;

  const RootPrimitive = asChild ? Slot.Root : "div";

  const items = (
    <>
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
      {shouldTruncate ? (
        <AvatarGroupItem
          child={
            // The slot needs an element: elements keep their props, anything else gets the default overflow item.
            React.isValidElement(overflowContent) ? (
              overflowContent
            ) : (
              <div className="bg-muted text-muted-foreground inline-flex size-full items-center justify-center rounded text-xs font-medium">
                {overflowContent}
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
      ) : null}
    </>
  );

  const content = rootElement ? React.cloneElement(rootElement, undefined, items) : items;

  return (
    <RootPrimitive
      data-orientation={orientation}
      data-slot="avatar-group"
      {...props}
      className={cn(avatarGroupVariants({ dir, orientation }), className)}
    >
      {content}
    </RootPrimitive>
  );
}
