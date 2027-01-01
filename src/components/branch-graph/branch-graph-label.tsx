import { Badge, type BadgeProps } from "~/components/badge";
import { cn } from "~/utils";

export type BranchGraphLabelProps = BadgeProps & {
  /**
   * Colour of the label, one of the variants of `Badge`.
   * @default "secondary"
   */
  variant?: BadgeProps["variant"];
};

export function BranchGraphLabel({ className, variant = "secondary", ...props }: BranchGraphLabelProps) {
  return (
    <Badge
      className={cn(
        "[&:is(a,button)]:relative [&:is(a,button)]:z-10",
        "[&_:is(a,button)]:relative [&_:is(a,button)]:z-10",
        className
      )}
      data-slot="branch-graph-label"
      variant={variant}
      {...props}
    />
  );
}
