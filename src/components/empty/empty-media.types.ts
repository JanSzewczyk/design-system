import { type VariantProps } from "class-variance-authority";

import { type emptyMediaVariants } from "./empty-media.styles";

type EmptyMediaCvaProps = VariantProps<typeof emptyMediaVariants>;
export type EmptyMediaVariantType = NonNullable<EmptyMediaCvaProps["variant"]>;
