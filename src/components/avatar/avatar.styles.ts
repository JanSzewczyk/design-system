import { cva } from "class-variance-authority";

export const avatarVariants = cva(
  [
    "group/avatar relative flex shrink-0 overflow-hidden rounded select-none has-data-[slot=avatar-badge]:overflow-visible",
    "after:border-border after:absolute after:inset-0 after:rounded-[inherit] after:border after:mix-blend-darken dark:after:mix-blend-lighten"
  ],
  {
    defaultVariants: {
      size: "default"
    },
    variants: {
      size: {
        default: "size-8",
        lg: "size-10",
        sm: "size-6"
      }
    }
  }
);
