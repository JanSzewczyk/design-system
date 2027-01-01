import { cva } from "class-variance-authority";

export const alertVariants = cva(
  [
    "group/alert relative grid w-full gap-0.5 rounded border px-2.5 py-2 text-start text-sm",
    "has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pe-18",
    "has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2",
    "*:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4"
  ],
  {
    defaultVariants: {
      variant: "default"
    },
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive: "bg-card text-error-text *:data-[slot=alert-description]:text-error-text/90 *:[svg]:text-current"
      }
    }
  }
);
