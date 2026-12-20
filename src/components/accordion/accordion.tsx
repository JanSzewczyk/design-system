import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";

export type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root>;
/**
 * A vertically stacked set of headings that each expand to show a section of content.
 *
 * @summary Lets the user show and hide sections of related content on one page, such as an FAQ.
 */
export function Accordion({ ...props }: AccordionProps) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}
