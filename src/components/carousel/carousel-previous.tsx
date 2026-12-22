import { ChevronLeftIcon } from "lucide-react";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

import { useCarousel } from "./carousel.context";

export type CarouselPreviousProps = Omit<React.ComponentProps<typeof Button>, "size" | "variant"> & {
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

export function CarouselPrevious({ className, variant = "outline", size = "icon", ...props }: CarouselPreviousProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <Button
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal" ? "inset-y-0 -left-12 my-auto" : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      data-slot="carousel-previous"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      size={size}
      variant={variant}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="sr-only">Previous slide</span>
    </Button>
  );
}
