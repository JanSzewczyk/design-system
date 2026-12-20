# Pattern: detail page

Use for one record: a project, a user, an order. Components: `Breadcrumb`, `Badge` / `Status`, `Button`,
`DropdownMenu`, `Tabs`, `Card`, `Item`, `Separator`, `AlertDialog`, `Sheet`, `Skeleton`, `Alert`.

## Structure

1. `Breadcrumb` back to the list.
2. Header: title (`text-heading-h1`), state `Badge` next to it, a description line in `text-mute`; actions on the
   right — one primary `Button`, the rest `variant="outline"` or inside a `DropdownMenu`.
3. Body: `Tabs` when there are several independent sections (Overview, Activity, Settings); otherwise `Card`s
   stacked with `gap-6`.
4. Key–value facts: an `Item` group or a two-column `grid` of label (`text-mute`) and value (`text-body-default`).
5. Editing a few fields: a `Sheet` with the form; editing everything: a separate page with the form pattern.

## States

- Loading: `Skeleton` for the title and each card.
- Not found: `Empty` with a link back to the list.
- Delete: `Button variant="error"` opens an `AlertDialog`; its `AlertDialogAction` uses `variant="error"` and says
  what is deleted.

## Example: delete confirmation

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button
} from "@szum-tech/design-system";

export function DeleteProjectButton({ onDelete }: { onDelete: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="error">Delete project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>Its files and history are removed for good.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onDelete} variant="error">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```
