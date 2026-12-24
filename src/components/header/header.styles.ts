import { cva } from "class-variance-authority";

/** Styles of the inner content area. The bar's own classes are inline in `header.tsx`. */
export const headerVariants = cva(["flex h-16 items-center"], {
  defaultVariants: { variant: "container" },
  variants: {
    variant: {
      container: "container",
      full: "w-full px-4 sm:px-8"
    }
  }
});
