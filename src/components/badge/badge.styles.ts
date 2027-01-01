import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  [
    "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all",
    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
    "has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
    "aria-invalid:border-error aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40",
    "[&>svg]:pointer-events-none [&>svg]:size-3!"
  ],
  {
    defaultVariants: {
      variant: "primary"
    },
    variants: {
      variant: {
        error:
          "bg-error text-error-foreground focus-visible:ring-error/20 dark:focus-visible:ring-error/40 [&:is(a,button)]:hover:bg-error/90",
        ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary-text underline-offset-4 hover:underline",
        outline:
          "border-border text-foreground [&:is(a,button)]:hover:bg-muted [&:is(a,button)]:hover:text-muted-foreground",
        primary: "bg-primary text-primary-foreground [&:is(a,button)]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [&:is(a,button)]:hover:bg-secondary/90",
        success:
          "bg-success text-success-foreground focus-visible:ring-success/20 [&:is(a,button)]:hover:bg-success/90",
        warning: "bg-warning text-warning-foreground focus-visible:ring-warning/20 [&:is(a,button)]:hover:bg-warning/90"
      }
    }
  }
);
