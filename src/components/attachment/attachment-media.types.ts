import { type VariantProps } from "class-variance-authority";

import { type attachmentMediaVariants } from "./attachment-media.styles";

type AttachmentMediaCvaProps = VariantProps<typeof attachmentMediaVariants>;
export type AttachmentMediaVariantType = NonNullable<AttachmentMediaCvaProps["variant"]>;
