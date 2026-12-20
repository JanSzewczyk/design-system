import { type VariantProps } from "class-variance-authority";

import { type avatarGroupVariants } from "./avatar-group.styles";

type AvatarGroupCvaProps = VariantProps<typeof avatarGroupVariants>;
export type AvatarGroupOrientationType = NonNullable<AvatarGroupCvaProps["orientation"]>;
export type AvatarGroupDirType = NonNullable<AvatarGroupCvaProps["dir"]>;
