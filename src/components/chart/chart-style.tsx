import { CHART_THEMES } from "./chart.constants";
import { type ChartConfig } from "./chart.types";

export type ChartStyleProps = {
  /**
   * The `data-chart` id of the container the colour variables are scoped to.
   */
  id: string;
  /**
   * The chart config whose `color` / `theme` entries become `--color-<key>` variables.
   */
  config: ChartConfig;
};

export function ChartStyle({ id, config }: ChartStyleProps) {
  const colorConfig = Object.entries(config).filter(([, config]) => config.theme ?? config.color);

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      // biome-ignore lint/security/noDangerouslySetInnerHtml: the CSS is built from the chart config, not from user markup
      dangerouslySetInnerHTML={{
        __html: Object.entries(CHART_THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ?? itemConfig.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`
          )
          .join("\n")
      }}
    />
  );
}
