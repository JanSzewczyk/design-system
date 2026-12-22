import { Avatar as AvatarPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type AvatarImagePrimitiveProps = React.ComponentProps<typeof AvatarPrimitive.Image>;

export type AvatarImageProps = AvatarImagePrimitiveProps & {
  /**
   * Address of the image. The fallback shows until it loads, and stays when it fails.
   */
  src?: AvatarImagePrimitiveProps["src"];
  /**
   * Names the person or entity for assistive technology. Use an empty string when the name is written next to
   * the avatar.
   */
  alt?: AvatarImagePrimitiveProps["alt"];
  /**
   * Called when the image starts loading, loads or fails.
   */
  onLoadingStatusChange?: AvatarImagePrimitiveProps["onLoadingStatusChange"];
};

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      className={cn("aspect-square size-full rounded-[inherit] object-cover", className)}
      data-slot="avatar-image"
      {...props}
    />
  );
}
