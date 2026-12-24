import { cva } from "class-variance-authority";

export const dialogContentVariants = cva(
  [
    "bg-popover text-popover-foreground ring-foreground/10 fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded p-4 text-sm ring-1 duration-100 outline-none",
    "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
  ],
  {
    defaultVariants: {
      width: "md"
    },
    variants: {
      width: {
        "2xl": "w-2xl",
        "3xl": "w-3xl",
        "4xl": "w-4xl",
        "5xl": "w-5xl",
        "6xl": "w-6xl",
        full: "w-full",
        lg: "w-lg",
        md: "w-md",
        sm: "w-sm",
        xl: "w-xl",
        xs: "w-xs"
      }
    }
  }
);
