import { cva } from "class-variance-authority";

export const cardVariants = cva(
  [
    "group/card bg-card text-card-foreground ring-foreground/10 flex flex-col gap-(--card-spacing) overflow-hidden rounded py-(--card-spacing) text-sm ring-1",
    "has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0",
    "*:[img:first-child]:rounded-t *:[img:last-child]:rounded-b"
  ],
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "[--card-spacing:--spacing(4)]",
        sm: "[--card-spacing:--spacing(3)]"
      }
    }
  }
);
