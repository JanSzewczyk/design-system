import * as React from "react";

import { cn } from "~/utils";

import { attachmentMediaVariants } from "./attachment-media.styles";
import { type AttachmentMediaVariantType } from "./attachment-media.types";

export type AttachmentMediaProps = React.ComponentProps<"div"> & {
  /**
   * What the media slot holds: an icon, or an `<img>` preview.
   * @default "icon"
   */
  variant?: AttachmentMediaVariantType;
};

export function AttachmentMedia({ className, variant = "icon", ...props }: AttachmentMediaProps) {
  return (
    <div
      className={cn(attachmentMediaVariants({ variant }), className)}
      data-slot="attachment-media"
      data-variant={variant}
      {...props}
    />
  );
}
