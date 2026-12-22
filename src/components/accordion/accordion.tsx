import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> & {
  /**
   * How many items can be open at the same time: one (`single`) or any number (`multiple`).
   */
  type: "single" | "multiple";
};

/**
 * A vertically stacked set of headings that each expand to show a section of content.
 *
 * @summary Lets the user show and hide sections of related content on one page, such as an FAQ.
 */
export function Accordion({ className, ...props }: AccordionProps) {
  return <AccordionPrimitive.Root className={cn("flex w-full flex-col", className)} data-slot="accordion" {...props} />;
}
