import { type VariantProps } from "class-variance-authority";

import { type cardVariants } from "./card.styles";

type CardCvaProps = VariantProps<typeof cardVariants>;
export type CardSizeType = NonNullable<CardCvaProps["size"]>;
