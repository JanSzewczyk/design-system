import { Avatar as AvatarPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { avatarVariants } from "./avatar.styles";
import { type AvatarSizeType } from "./avatar.types";

export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> & {
  /**
   * Width and height of the avatar: `sm` is 24px, `default` 32px and `lg` 40px. Also scales the fallback text
   * and the badge.
   * @default "default"
   */
  size?: AvatarSizeType;
};

/**
 * An image of a user or an entity, with a fallback shown when the image is missing.
 *
 * @summary Represents a user or an entity by their picture or initials.
 */
export function Avatar({ className, size = "default", ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      className={cn(avatarVariants({ size }), className)}
      data-size={size}
      data-slot="avatar"
      {...props}
    />
  );
}
