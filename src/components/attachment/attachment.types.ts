import { type VariantProps } from "class-variance-authority";

import { type attachmentVariants } from "./attachment.styles";

type AttachmentCvaProps = VariantProps<typeof attachmentVariants>;
export type AttachmentSizeType = NonNullable<AttachmentCvaProps["size"]>;
export type AttachmentOrientationType = NonNullable<AttachmentCvaProps["orientation"]>;

export const AttachmentState = {
  DONE: "done",
  ERROR: "error",
  IDLE: "idle",
  PROCESSING: "processing",
  UPLOADING: "uploading"
} as const;
export type AttachmentState = (typeof AttachmentState)[keyof typeof AttachmentState];
