import { type VariantProps } from "class-variance-authority";

import { type headerVariants } from "./header.styles";

type HeaderCvaProps = VariantProps<typeof headerVariants>;
export type HeaderVariantType = NonNullable<HeaderCvaProps["variant"]>;
