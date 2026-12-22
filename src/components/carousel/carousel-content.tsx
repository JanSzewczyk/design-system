import * as React from "react";

import { cn } from "~/utils";

import { useCarousel } from "./carousel.context";

export type CarouselContentProps = React.ComponentProps<"div">;

export function CarouselContent({ className, ...props }: CarouselContentProps) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div className="overflow-hidden" data-slot="carousel-content" ref={carouselRef}>
      <div className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)} {...props} />
    </div>
  );
}
