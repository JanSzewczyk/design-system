import { cva } from "class-variance-authority";

export const fileUploadListVariants = cva(
  [
    "flex flex-col gap-1.5",
    "data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-top-2",
    "data-[state=inactive]:animate-out data-[state=inactive]:fade-out-0 data-[state=inactive]:slide-out-to-top-2"
  ],
  {
    defaultVariants: {
      orientation: "vertical"
    },
    variants: {
      orientation: {
        horizontal: "flex-row overflow-x-auto p-1.5",
        vertical: ""
      }
    }
  }
);
