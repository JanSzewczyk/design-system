import useEmblaCarousel from "embla-carousel-react";
import * as React from "react";

import { type CarouselApi, CarouselContext, type CarouselOptions, type CarouselPlugin } from "./carousel.context";
import { carouselVariants } from "./carousel.styles";

export type CarouselProps = React.ComponentProps<"div"> & {
  /** Embla Carousel options, such as `loop` or `align`. The axis comes from `orientation`. */
  opts?: CarouselOptions;
  /** Embla Carousel plugins, such as autoplay. */
  plugins?: CarouselPlugin;
  /**
   * Direction the slides scroll in.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /** Receives the Embla Carousel API, to control the carousel or listen to its events. */
  setApi?: (api: CarouselApi) => void;
};

/**
 * A slideshow of items that scrolls horizontally or vertically, with previous and next buttons, built on Embla Carousel.
 *
 * @summary Shows a set of images or cards one view at a time in limited space.
 */
export function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y"
    },
    plugins
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);

    return () => {
      api?.off("reInit", onSelect);
      api?.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <CarouselContext.Provider
      value={{
        api: api,
        canScrollNext,
        canScrollPrev,
        carouselRef,
        opts,
        orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollNext,
        scrollPrev
      }}
    >
      <div
        aria-roledescription="carousel"
        className={carouselVariants({ className, orientation })}
        data-slot="carousel"
        onKeyDownCapture={handleKeyDown}
        role="region"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}
