import { type VariantProps } from "class-variance-authority";

import { type fieldVariants } from "./field.styles";

type FieldCvaProps = VariantProps<typeof fieldVariants>;

export type FieldOrientationType = NonNullable<FieldCvaProps["orientation"]>;
