import { cva } from "class-variance-authority";

export const attachmentMediaVariants = cva(
  [
    "bg-muted text-foreground relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm",
    "group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7",
    "group-data-[state=error]/attachment:bg-error/10 group-data-[state=error]/attachment:text-error-text",
    "group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6!",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    "group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6",
    "group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5"
  ],
  {
    defaultVariants: {
      variant: "icon"
    },
    variants: {
      variant: {
        icon: "",
        image: [
          "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100",
          "*:[img]:aspect-square *:[img]:w-full *:[img]:object-cover"
        ]
      }
    }
  }
);
