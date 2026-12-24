import { cva } from "class-variance-authority";

export const itemVariants = cva(
  [
    "group/item flex w-full flex-wrap items-center rounded border text-sm transition-colors duration-100 outline-none",
    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
    "[a]:hover:bg-muted [a]:transition-colors"
  ],
  {
    defaultVariants: {
      size: "default",
      variant: "default"
    },
    variants: {
      size: {
        default: "gap-2.5 px-3 py-2.5",
        sm: "gap-2.5 px-3 py-2.5",
        xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0 in-data-[slot=menu-content]:p-0"
      },
      variant: {
        default: "border-transparent",
        muted: "bg-muted/50 border-transparent",
        outline: "border-border"
      }
    }
  }
);
