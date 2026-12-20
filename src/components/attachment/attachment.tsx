import * as React from "react";

import { cn } from "~/utils";

import { attachmentVariants } from "./attachment.styles";
import { type AttachmentOrientationType, type AttachmentSizeType, type AttachmentState } from "./attachment.types";

export type AttachmentProps = React.ComponentProps<"div"> & {
  /**
   * Upload state. Styles the attachment and shimmers the title while `uploading` or `processing`.
   * @default "done"
   */
  state?: AttachmentState;
  /**
   * Size of the attachment.
   * @default "default"
   */
  size?: AttachmentSizeType;
  /**
   * Lays the media beside (`horizontal`) or above (`vertical`) the content.
   * @default "horizontal"
   */
  orientation?: AttachmentOrientationType;
};

/**
 * A file or image with its media, name, metadata, upload state and actions.
 *
 * @summary Shows a file attached to a message or a form, with its upload progress and actions.
 */
export function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: AttachmentProps) {
  return (
    <div
      className={cn(attachmentVariants({ orientation, size }), className)}
      data-orientation={orientation}
      data-size={size}
      data-slot="attachment"
      data-state={state}
      {...props}
    />
  );
}
