# Pattern: dashboard

Use for an overview of metrics and recent activity. Components: `Sidebar` (app shell), `Card` parts, `Chart`,
`CountingNumber`, `Badge`, `Table` / `Item`, `Tabs` or `Select` for the period, `Skeleton`, `Empty`.

## Structure

1. App shell: `Sidebar` for navigation when the app has more than a few sections; the page content sits next to it.
2. Header row: title (`text-heading-h1`) and a period switch (`Tabs` or `Select`) on the right.
3. KPI row: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4` of `Card`s — `CardDescription` for the metric name, the value
   in `text-heading-h2`, the change as a `Badge` (`variant="success"` up, `variant="error"` down).
4. Charts: `Chart` inside a `Card` with `CardHeader` (title and one-line description); colors only from
   `chart-1` … `chart-5`.
5. Recent activity: `Table` or an `Item` group in a `Card`, with a link `Button variant="link"` to the full list.

## States

- Loading: each card keeps its size and shows a `Skeleton`; do not block the whole page.
- No data for the period: an `Empty` inside the chart card, not an empty chart.
- One widget failed: an `Alert variant="destructive"` inside that card; the rest of the page stays usable.

## Example: KPI card

```tsx
import { Badge, Card, CardDescription, CardHeader, CardTitle } from "@szum-tech/design-system";

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader>
          <CardDescription>Revenue</CardDescription>
          <CardTitle className="text-heading-h2">$12,480</CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}
```
