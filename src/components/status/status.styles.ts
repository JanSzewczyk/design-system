import { cva } from "class-variance-authority";

export const statusVariants = cva(
  [
    "inline-flex w-fit shrink-0 items-center gap-1.5 overflow-hidden rounded-full border px-2.5 py-1",
    "text-xs font-medium whitespace-nowrap transition-colors"
  ],
  {
    defaultVariants: {
      variant: "default"
    },
    variants: {
      variant: {
        default:
          "bg-muted text-muted-foreground **:data-[slot=status-indicator]:bg-muted-foreground border-transparent",
        error: "border-error/20 bg-error/10 text-error-text **:data-[slot=status-indicator]:bg-error",
        primary: "border-primary/20 bg-primary/10 text-primary-text **:data-[slot=status-indicator]:bg-primary-text",
        success: "border-success/20 bg-success/10 text-success **:data-[slot=status-indicator]:bg-success",
        warning: "border-warning/20 bg-warning/10 text-warning-text **:data-[slot=status-indicator]:bg-warning-text"
      }
    }
  }
);
