import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { AVATAR_GROUP_GAP, AVATAR_GROUP_OVERLAP } from "./avatar-group.constants";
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
      // It is the overlap (`-space-x-1` / `-space-y-1` in the styles) plus the visible gap, whatever the size.
      const cut = AVATAR_GROUP_OVERLAP + AVATAR_GROUP_GAP;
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
