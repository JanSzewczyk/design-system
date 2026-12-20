import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { type AvatarGroupDirType, type AvatarGroupOrientationType } from "./avatar-group.types";

type AvatarGroupItemProps = Omit<React.ComponentProps<typeof Slot.Root>, "dir"> & {
  orientation?: AvatarGroupOrientationType;
  dir?: AvatarGroupDirType;
  child: React.ReactNode;
  index: number;
  itemCount: number;
  size: number;
  reverse: boolean;
};

export function AvatarGroupItem({
  child,
  index,
  size,
  orientation,
  dir = "ltr",
  reverse,
  itemCount,
  className,
  style,
  ...props
}: AvatarGroupItemProps) {
  const maskStyle = React.useMemo<React.CSSProperties>(() => {
    let maskImage = "";

    let shouldMask = false;

    if (orientation === "vertical" && dir === "rtl" && reverse) {
      shouldMask = index !== itemCount - 1;
    } else {
      shouldMask = reverse ? index < itemCount - 1 : index > 0;
    }

    if (shouldMask) {
      // A straight band instead of a circle: the cut follows the edge of the neighbouring item for any
      // corner radius, so the separating line stays visible on rounded squares and circles alike.
      // Same reach as the circular cut-out had at the middle of the edge: size / 2 - (size / 4 + size / 10).
      const cut = size * 0.15;
      const direction = orientation === "vertical" ? "to bottom" : "to right";
      const cutsStart = (dir === "ltr") === !reverse;

      maskImage = cutsStart
        ? `linear-gradient(${direction}, transparent ${cut}px, white ${cut}px)`
        : `linear-gradient(${direction}, white ${size - cut}px, transparent ${size - cut}px)`;
    }

    return {
      height: size,
      maskImage,
      width: size
    };
  }, [size, index, orientation, dir, reverse, itemCount]);

  return (
    <Slot.Root
      className={cn("size-full shrink-0 overflow-hidden rounded [&_img]:size-full", className)}
      data-slot="avatar-group-item"
      style={{
        ...maskStyle,
        ...style
      }}
      {...props}
    >
      {child}
    </Slot.Root>
  );
}
