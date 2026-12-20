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
      const maskRadius = size / 2;
      const maskOffset = size / 4 + size / 10;

      if (orientation === "vertical") {
        if (dir === "ltr") {
          if (reverse) {
            maskImage = `radial-gradient(circle ${maskRadius}px at 50% ${size + maskOffset}px, transparent 99%, white 100%)`;
          } else {
            maskImage = `radial-gradient(circle ${maskRadius}px at 50% -${maskOffset}px, transparent 99%, white 100%)`;
          }
        } else {
          if (reverse) {
            maskImage = `radial-gradient(circle ${maskRadius}px at 50% -${maskOffset}px, transparent 99%, white 100%)`;
          } else {
            maskImage = `radial-gradient(circle ${maskRadius}px at 50% ${size + maskOffset}px, transparent 99%, white 100%)`;
          }
        }
      } else {
        if (dir === "ltr") {
          if (reverse) {
            maskImage = `radial-gradient(circle ${maskRadius}px at ${size + maskOffset}px 50%, transparent 99%, white 100%)`;
          } else {
            maskImage = `radial-gradient(circle ${maskRadius}px at -${maskOffset}px 50%, transparent 99%, white 100%)`;
          }
        } else {
          if (reverse) {
            maskImage = `radial-gradient(circle ${maskRadius}px at -${maskOffset}px 50%, transparent 99%, white 100%)`;
          } else {
            maskImage = `radial-gradient(circle ${maskRadius}px at ${size + maskOffset}px 50%, transparent 99%, white 100%)`;
          }
        }
      }
    }

    return {
      height: size,
      maskImage,
      width: size
    };
  }, [size, index, orientation, dir, reverse, itemCount]);

  return (
    <Slot.Root
      className={cn("size-full shrink-0 overflow-hidden rounded-full [&_img]:size-full", className)}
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
