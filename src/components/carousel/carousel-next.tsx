import { ChevronRightIcon } from "lucide-react";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

import { useCarousel } from "./carousel.context";

export type CarouselNextProps = Omit<React.ComponentProps<typeof Button>, "size" | "variant"> & {
  /**
   * Visual style of the button.
   * @default "outline"
   */
  variant?: React.ComponentProps<typeof Button>["variant"];
  /**
   * Size of the button. Use an `icon` size.
   * @default "icon"
   */
  size?: React.ComponentProps<typeof Button>["size"];
};

export function CarouselNext({ className, variant = "outline", size = "icon", ...props }: CarouselNextProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <Button
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal" ? "inset-y-0 -right-12 my-auto" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      data-slot="carousel-next"
      disabled={!canScrollNext}
      onClick={scrollNext}
      size={size}
      variant={variant}
      {...props}
    >
      <ChevronRightIcon />
      <span className="sr-only">Next slide</span>
    </Button>
  );
}
