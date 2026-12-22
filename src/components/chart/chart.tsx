import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "~/utils";
import { CHART_INITIAL_DIMENSION } from "./chart.constants";
import { ChartContext, type ChartContextValue } from "./chart.context";
import { type ChartConfig } from "./chart.types";
import { ChartStyle } from "./chart-style";

export type ChartContainerProps = Omit<React.ComponentProps<"div">, "children"> & {
  /**
   * Labels, icons and colours of the chart's data keys. Each colour becomes a `--color-<key>` CSS variable
   * scoped to the chart, so a series can use `fill="var(--color-desktop)"`.
   */
  config: ChartConfig;
  /**
   * A Recharts chart, e.g. `<BarChart>`. It is rendered inside Recharts' `ResponsiveContainer`.
   */
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
  /**
   * Suffix of the `data-chart` id the colour variables are scoped to. Generated when omitted.
   */
  id?: string;
  /**
   * Size used for the first render, before the container is measured.
   * @default { width: 320, height: 200 }
   */
  initialDimension?: { width: number; height: number };
};

/**
 * The root of a chart: wraps a Recharts chart and themes it with the design system's colours, tooltip and legend.
 *
 * @summary Visualises numeric data as a chart.
 */
export function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = CHART_INITIAL_DIMENSION,
  ...props
}: ChartContainerProps) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

  const contextValue = React.useMemo<ChartContextValue>(() => ({ config }), [config]);

  return (
    <ChartContext.Provider value={contextValue}>
      <div
        className={cn(
          "flex aspect-video justify-center text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground",
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50",
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border",
          "[&_.recharts-dot[stroke='#fff']]:stroke-transparent",
          "[&_.recharts-layer]:outline-hidden",
          "[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border",
          "[&_.recharts-radial-bar-background-sector]:fill-muted",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted",
          "[&_.recharts-reference-line_[stroke='#ccc']]:stroke-border",
          "[&_.recharts-sector]:outline-hidden",
          "[&_.recharts-sector[stroke='#fff']]:stroke-transparent",
          "[&_.recharts-surface]:outline-hidden",
          className
        )}
        data-chart={chartId}
        data-slot="chart"
        {...props}
      >
        <ChartStyle config={config} id={chartId} />
        <RechartsPrimitive.ResponsiveContainer initialDimension={initialDimension}>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}
