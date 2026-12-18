import * as React from "react";

import { cn } from "~/utils";

export type CardTitleProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <div
      className={cn("text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", className)}
      data-slot="card-title"
      {...props}
    />
  );
}
