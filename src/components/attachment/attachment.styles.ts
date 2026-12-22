import { cva } from "class-variance-authority";

export const attachmentVariants = cva(
  [
    "group/attachment bg-card text-card-foreground relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded border transition-colors",
    "focus-within:ring-ring/50 focus-within:ring-1",
    "has-[>a,>button]:hover:bg-muted/50",
    "data-[state=error]:border-error/30 data-[state=idle]:border-dashed"
  ],
  {
    defaultVariants: {
      orientation: "horizontal",
      size: "default"
    },
    variants: {
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30"
      },
      size: {
        default:
          "gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
        sm: "gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
        xs: "gap-1.5 text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1"
      }
    }
  }
);
