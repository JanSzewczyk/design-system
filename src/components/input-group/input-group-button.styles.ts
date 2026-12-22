import { cva } from "class-variance-authority";

export const inputGroupButtonVariants = cva("flex items-center gap-2 text-sm shadow-none", {
  defaultVariants: {
    size: "xs"
  },
  variants: {
    size: {
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      "icon-xs": "size-6 rounded p-0 has-[>svg]:p-0",
      sm: "",
      xs: "h-6 gap-1 rounded px-1.5 [&>svg:not([class*='size-'])]:size-3.5"
    }
  }
});
