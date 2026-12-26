# Pattern: list page

Use for a collection of records: projects, users, invoices. Components: `Table` parts (or `Item` parts for a simple
list), `Input` / `InputGroup` for search, `Select` for filters, `DropdownMenu` for row actions, `Badge` / `Status`
for state, `Pagination`, `Skeleton`, `Empty`, `Alert`.

## Structure

1. Header row: page title (`h1` with `text-heading-h1`) on the left, the primary action (`Button`) on the right.
2. Toolbar: search and filters in a `flex flex-wrap items-center gap-2` row.
3. Content: `Table` for records with several columns; `Item` list for rows with one title and a description.
4. Row actions: an icon `Button variant="ghost"` with an `aria-label`, opening a `DropdownMenu`; destructive items
   use `variant="error"` and open an `AlertDialog`.
5. `Pagination` under the content when the list is paged.
6. Sorting, column visibility or row selection: build the table as in [data-table.md](data-table.md).

## States

- Loading: `Skeleton` rows in the shape of the table, not a page-wide spinner.
- Empty (no records at all): `Empty` with an icon, a title, one sentence and the primary action.
- Empty after filtering: `Empty` with a "Clear filters" `Button variant="outline"`.
- Error: `Alert variant="destructive"` with what failed and a retry `Button`.

## Example

```tsx
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@szum-tech/design-system";
import { FolderIcon, PlusIcon } from "lucide-react";

export function ProjectsPage({ isLoading, projects }: ProjectsPageProps) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-heading-h1">Projects</h1>
        <Button startIcon={<PlusIcon />}>New project</Button>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton className="h-10 w-full" key={index} />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderIcon />
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Create your first project to get started.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Create project</Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>{project.owner}</TableCell>
                <TableCell className="text-right">{/* row actions: DropdownMenu */}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}
```
