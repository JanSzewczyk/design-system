import { type VariantProps } from "class-variance-authority";

import { type avatarVariants } from "./avatar.styles";

type AvatarCvaProps = VariantProps<typeof avatarVariants>;
export type AvatarSizeType = NonNullable<AvatarCvaProps["size"]>;
