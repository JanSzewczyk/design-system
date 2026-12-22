import * as React from "react";
import type * as RechartsPrimitive from "recharts";

import { cn } from "~/utils";

import { useChartContext } from "./chart.context";
import { getPayloadConfigFromPayload } from "./chart.utils";

export type ChartLegendContentProps = React.ComponentProps<"div"> &
  RechartsPrimitive.DefaultLegendContentProps & {
    /**
     * Shows the colour swatch instead of the icon set in the chart config.
     * @default false
     */
    hideIcon?: boolean;
    /**
     * Config or data key used to pick each item's label. Defaults to the series' data key.
     */
    nameKey?: string;
  };

export function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey
}: ChartLegendContentProps) {
  const { config } = useChartContext("ChartLegendContent");

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      className={cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className)}
      data-slot="chart-legend-content"
      data-vertical-align={verticalAlign}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);

          return (
            <div
              className="[&>svg]:text-muted-foreground flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3"
              // biome-ignore lint/suspicious/noArrayIndexKey: Recharts payload items have no stable id
              key={index}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div className="h-2 w-2 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color }} />
              )}
              {itemConfig?.label}
            </div>
          );
        })}
    </div>
  );
}
