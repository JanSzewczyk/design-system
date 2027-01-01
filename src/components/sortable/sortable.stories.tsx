import { arrayMove } from "@dnd-kit/sortable";
import { FileTextIcon, GripVerticalIcon, ImageIcon, MusicIcon, VideoIcon } from "lucide-react";
import * as React from "react";

import { expect, fireEvent, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Badge,
  type BadgeVariant,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "~/components";
import { cn } from "~/utils";
import { toast } from "../toaster";
import { Sortable, SortableContent, SortableItem, SortableItemHandle, SortableOverlay } from ".";

const meta = preview.meta({
  argTypes: {
    orientation: { control: "select", options: ["vertical", "horizontal", "mixed"] },
    strategy: { control: "select", options: ["vertical", "horizontal", "grid"] }
  },
  component: Sortable,
  subcomponents: { SortableContent, SortableItem, SortableItemHandle, SortableOverlay },
  title: "Components/Sortable"
});

function getCenter(element: Element) {
  const rect = element.getBoundingClientRect();
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 };
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

/** Drags the item of `source` onto the item of `target` with the mouse, and drops it once the target makes room. */
async function dragWithMouse(source: Element, target: Element) {
  const from = getCenter(source);
  const to = getCenter(target);
  const targetItem = target.closest<HTMLElement>('[data-slot="sortable-item"]');

  fireEvent.mouseDown(source, { button: 0, ...from });
  await waitFor(async () => {
    fireEvent.mouseMove(document, to);
    await nextFrame();
    const { m41, m42 } = new DOMMatrixReadOnly(targetItem?.style.transform);
    await expect(Math.abs(m41) + Math.abs(m42)).toBeGreaterThan(0);
  });
  fireEvent.mouseUp(document, to);
}

function getSlots(root: Element, slot: string) {
  return Array.from(root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`));
}

function getOrder(root: Element) {
  return getSlots(root, "sortable-item").map((item) => item.dataset.value);
}

interface Trick {
  id: string;
  title: string;
  description: string;
}
const defaultTricks: Array<Trick> = [
  { description: "The 900 is a trick where you spin 900 degrees in the air.", id: "1", title: "The 900" },
  { description: "The Indy Backflip is a trick where you backflip in the air.", id: "2", title: "Indy Backflip" },
  { description: "The Pizza Guy is a trick where you flip the pizza guy.", id: "3", title: "Pizza Guy" },
  { description: "The Rocket Air is a trick where you rocket air.", id: "4", title: "Rocket Air" },
  {
    description: "The Kickflip Backflip is a trick where you kickflip backflip.",
    id: "5",
    title: "Kickflip Backflip"
  },
  { description: "The FS 540 is a trick where you fs 540.", id: "6", title: "FS 540" }
];

type TrickCardProps = Omit<React.ComponentProps<typeof SortableItem>, "value"> & {
  trick: Trick;
};

function TrickCard({ trick, ...props }: TrickCardProps) {
  return (
    <SortableItem asChild value={trick.id} {...props}>
      <div className="bg-muted text-foreground flex size-full flex-col gap-1 rounded border p-4 shadow-sm">
        <div className="text-sm leading-tight font-medium sm:text-base">{trick.title}</div>
        <span className="text-muted-foreground line-clamp-2 hidden text-sm sm:inline-block">{trick.description}</span>
      </div>
    </SortableItem>
  );
}

export const Playground = meta.story({
  args: {
    children: null,
    flatCursor: false,
    getItemValue: (item) => (item as Trick).id,
    onValueChange: fn(),
    orientation: "mixed",
    value: defaultTricks
  },
  render(args) {
    const [tricks, setTricks] = React.useState(defaultTricks);

    return (
      <Sortable
        {...args}
        getItemLabel={(item) => item.title}
        getItemValue={(item) => item.id}
        onValueChange={(value) => {
          setTricks(value);
          args.onValueChange(value);
        }}
        value={tricks}
      >
        <SortableContent className="grid auto-rows-fr grid-cols-3 gap-2.5">
          {tricks.map((trick) => (
            <TrickCard asHandle key={trick.id} trick={trick} />
          ))}
        </SortableContent>
        <SortableOverlay>
          {(activeItem) => {
            const trick = tricks.find((trick) => trick.id === activeItem.value);

            if (!trick) return null;

            return <TrickCard trick={trick} />;
          }}
        </SortableOverlay>
      </Sortable>
    );
  }
});

Playground.test("dragging a card reorders the grid", async ({ args, canvasElement }) => {
  const items = getSlots(canvasElement, "sortable-item");
  await dragWithMouse(items[0] as HTMLElement, items[2] as HTMLElement);
  await waitFor(() => expect(getOrder(canvasElement)).toEqual(["2", "3", "1", "4", "5", "6"]));
  await expect(args.onValueChange).toHaveBeenCalledOnce();
});

Playground.test("a mouse move of 5 px starts a drag and shows one overlay copy", async ({ canvasElement }) => {
  const [item] = getSlots(canvasElement, "sortable-item");
  const { clientX, clientY } = getCenter(item as HTMLElement);

  fireEvent.mouseDown(item as HTMLElement, { button: 0, clientX, clientY });
  fireEvent.mouseMove(document, { clientX: clientX + 5, clientY });
  await waitFor(() => expect(screen.getAllByText("The 900")).toHaveLength(2));
  await expect(item).toHaveAttribute("data-dragging", "");
  fireEvent.mouseUp(document, { clientX, clientY });
  await waitFor(() => expect(screen.getAllByText("The 900")).toHaveLength(1));
});

Playground.test("a card with asHandle is a focusable button described by the instructions", async ({ canvas }) => {
  const card = canvas.getByRole("button", { name: /the 900/i });
  await expect(card).toHaveAttribute("tabindex", "0");
  await expect(card).toHaveAccessibleDescription(/use the arrow keys to move it/i);
});

interface SortableItem {
  id: string;
  title: string;
  description: string;
  type: "image" | "document" | "audio" | "video";
  size: string;
}
const defaultItems: Array<SortableItem> = [
  {
    description: "Main product image",
    id: "1",
    size: "2.4 MB",
    title: "Product Demo",
    type: "image"
  },
  {
    description: "Technical details document",
    id: "2",
    size: "1.2 MB",
    title: "Product Specification",
    type: "document"
  },
  {
    description: "How to use the product",
    id: "3",
    size: "15.7 MB",
    title: "Product Demo Video",
    type: "video"
  },
  {
    description: "Audio instructions",
    id: "4",
    size: "8.3 MB",
    title: "Product Audio Guide",
    type: "audio"
  },
  {
    description: "Additional product view",
    id: "5",
    size: "3.1 MB",
    title: "Product Specification",
    type: "image"
  }
];
function getTypeIcon(type: SortableItem["type"]) {
  switch (type) {
    case "image":
      return <ImageIcon className="h-4 w-4" />;
    case "document":
      return <FileTextIcon className="h-4 w-4" />;
    case "audio":
      return <MusicIcon className="h-4 w-4" />;
    case "video":
      return <VideoIcon className="h-4 w-4" />;
    default:
      return null;
  }
}
function getTypeColor(type: SortableItem["type"]): BadgeVariant {
  switch (type) {
    case "image":
      return "primary";
    case "document":
      return "success";
    case "audio":
      return "error";
    case "video":
      return "secondary";
    default:
      return "primary";
  }
}

export const List = meta.story({
  render() {
    const [items, setItems] = React.useState<Array<SortableItem>>(defaultItems);

    function handleValueChange(newItems: Array<SortableItem>) {
      setItems(newItems);
      // Show toast with new order
      toast.success("Items reordered successfully!", {
        description: newItems.map((item, index) => `${index + 1}. ${item.title}`).join(", ")
      });
    }

    function getItemValue(item: SortableItem) {
      return item.id;
    }

    return (
      <div className="mx-auto w-full max-w-xl space-y-8 p-6">
        <Sortable
          className="space-y-2"
          getItemValue={getItemValue}
          onValueChange={handleValueChange}
          strategy="vertical"
          value={items}
        >
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id}>
              <div className="bg-background flex items-center gap-3 rounded border p-3 transition-colors">
                <SortableItemHandle className="text-muted-foreground hover:text-foreground">
                  <GripVerticalIcon className="size-4" />
                </SortableItemHandle>
                <div className="text-muted-foreground flex items-center gap-2">{getTypeIcon(item.type)}</div>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-medium">{item.title}</h4>
                  <p className="text-muted-foreground truncate text-xs">{item.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={getTypeColor(item.type)}>{item.type}</Badge>
                  <span className="text-muted-foreground text-xs">{item.size}</span>
                </div>
              </div>
            </SortableItem>
          ))}
        </Sortable>
      </div>
    );
  }
});

List.test("renders all sortable items", async ({ canvas }) => {
  await expect(canvas.getByText("Product Demo")).toBeVisible();
  await expect(canvas.getByText("Product Demo Video")).toBeVisible();
  await expect(canvas.getByText("Product Audio Guide")).toBeVisible();
  const specs = canvas.getAllByText("Product Specification");
  await expect(specs).toHaveLength(2);
});

List.test("renders data-slot attributes", async ({ canvasElement }) => {
  const sortable = canvasElement.querySelector('[data-slot="sortable"]');
  await expect(sortable).toBeTruthy();

  const items = canvasElement.querySelectorAll('[data-slot="sortable-item"]');
  await expect(items.length).toBe(5);

  const handles = canvasElement.querySelectorAll('[data-slot="sortable-item-handle"]');
  await expect(handles.length).toBe(5);
});

List.test("renders badges with correct type labels", async ({ canvas }) => {
  const imageBadges = canvas.getAllByText("image");
  await expect(imageBadges).toHaveLength(2);

  await expect(canvas.getByText("document")).toBeVisible();
  await expect(canvas.getByText("video")).toBeVisible();
  await expect(canvas.getByText("audio")).toBeVisible();
});

List.test("renders item descriptions and file sizes", async ({ canvas }) => {
  await expect(canvas.getByText("Main product image")).toBeVisible();
  await expect(canvas.getByText("Technical details document")).toBeVisible();
  await expect(canvas.getByText("2.4 MB")).toBeVisible();
  await expect(canvas.getByText("15.7 MB")).toBeVisible();
});

List.test("items are focusable buttons and handles are plain elements", async ({ canvasElement }) => {
  const [item] = getSlots(canvasElement, "sortable-item");
  await expect(item).toHaveAttribute("role", "button");
  await expect(item).toHaveAttribute("tabindex", "0");
  await expect(item).toHaveAttribute("data-dragging", "false");

  const [handle] = getSlots(canvasElement, "sortable-item-handle");
  await expect(handle?.tagName).toBe("DIV");
  await expect(handle).not.toHaveAttribute("tabindex");
  await expect(handle).toHaveAttribute("data-dragging", "false");
});

List.test("dragging a handle reorders the list", async ({ canvasElement }) => {
  const handles = getSlots(canvasElement, "sortable-item-handle");
  await dragWithMouse(handles[0] as HTMLElement, handles[2] as HTMLElement);
  await waitFor(() => expect(getOrder(canvasElement)).toEqual(["2", "3", "1", "4", "5"]));
});

List.test("a mouse move under 10 px does not start a drag", async ({ canvasElement }) => {
  const [root] = getSlots(canvasElement, "sortable");
  const [handle] = getSlots(canvasElement, "sortable-item-handle");
  const { clientX, clientY } = getCenter(handle as HTMLElement);

  fireEvent.mouseDown(handle as HTMLElement, { button: 0, clientX, clientY });
  fireEvent.mouseMove(document, { clientX, clientY: clientY + 8 });
  await nextFrame();
  await expect(root).toHaveAttribute("data-dragging", "false");

  fireEvent.mouseMove(document, { clientX, clientY: clientY + 12 });
  await waitFor(() => expect(root).toHaveAttribute("data-dragging", "true"));
  fireEvent.mouseUp(document, { clientX, clientY });
});

List.test("a copy of the dragged item follows the pointer", async ({ canvasElement }) => {
  const [handle] = getSlots(canvasElement, "sortable-item-handle");
  const { clientX, clientY } = getCenter(handle as HTMLElement);

  fireEvent.mouseDown(handle as HTMLElement, { button: 0, clientX, clientY });
  fireEvent.mouseMove(document, { clientX, clientY: clientY + 20 });
  await waitFor(() => expect(document.querySelectorAll('[data-slot="sortable-item"][data-value="1"]')).toHaveLength(2));
  fireEvent.mouseUp(document, { clientX, clientY });
});

interface GridItem {
  id: string;
  title: string;
  description: string;
  type: "image" | "document" | "audio" | "video";
  size: string;
  priority: "high" | "medium" | "low";
}
const defaultGridItems: Array<GridItem> = [
  {
    description: "Main banner image",
    id: "1",
    priority: "high",
    size: "2.4 MB",
    title: "Hero Image",
    type: "image"
  },
  {
    description: "Technical documentation",
    id: "2",
    priority: "medium",
    size: "1.2 MB",
    title: "Product Specs",
    type: "document"
  },
  {
    description: "Product demonstration",
    id: "3",
    priority: "high",
    size: "15.7 MB",
    title: "Demo Video",
    type: "video"
  },
  {
    description: "Voice instructions",
    id: "4",
    priority: "low",
    size: "8.3 MB",
    title: "Audio Guide",
    type: "audio"
  },
  {
    description: "Product view 1",
    id: "5",
    priority: "medium",
    size: "3.1 MB",
    title: "Gallery Photo 1",
    type: "image"
  },
  {
    description: "Product view 2",
    id: "6",
    priority: "medium",
    size: "2.8 MB",
    title: "Gallery Photo 2",
    type: "image"
  },
  {
    description: "Installation guide",
    id: "7",
    priority: "high",
    size: "4.2 MB",
    title: "User Manual",
    type: "document"
  },
  {
    description: "Ambient soundtrack",
    id: "8",
    priority: "low",
    size: "12.1 MB",
    title: "Background Music",
    type: "audio"
  },
  {
    description: "Key product features",
    id: "9",
    priority: "high",
    size: "N/A",
    title: "Feature Highlight",
    type: "audio"
  }
];
function getItemSize(type: GridItem["type"]) {
  switch (type) {
    case "image":
    case "video":
      return "col-span-1 row-span-1";
    case "document":
    case "audio":
      return "col-span-1 row-span-1";
    default:
      return "col-span-1 row-span-1";
  }
}

export const Grid = meta.story({
  render() {
    const [items, setItems] = React.useState<Array<GridItem>>(defaultGridItems);
    function handleValueChange(newItems: Array<GridItem>) {
      setItems(newItems);
      // Show toast with new order
      toast.success("Grid items reordered successfully!", {
        description: `New order: ${newItems.map((item, index) => `${index + 1}. ${item.title}`).join(", ")}`
      });
    }
    function getItemValue(item: GridItem) {
      return item.id;
    }
    return (
      <div className="mx-auto w-full max-w-2xl space-y-6 p-4">
        <Sortable
          className="grid auto-rows-fr grid-cols-3 gap-3"
          getItemValue={getItemValue}
          onValueChange={handleValueChange}
          strategy="grid"
          value={items}
        >
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id}>
              <div
                className={cn(
                  "group bg-background hover:bg-accent/50 relative cursor-pointer rounded border p-3 transition-colors",
                  getItemSize(item.type),
                  "flex min-h-25 flex-col"
                )}
              >
                <SortableItemHandle className="text-muted-foreground hover:text-foreground absolute inset-e-1.5 top-2.5 z-10 opacity-0 transition-opacity group-hover:opacity-100">
                  <GripVerticalIcon className="h-3.5 w-3.5" />
                </SortableItemHandle>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-medium">{item.title}</h4>
                  <p className="text-muted-foreground mt-0.5 truncate text-xs">{item.description}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <Badge variant={getTypeColor(item.type)}>{item.type}</Badge>
                </div>
              </div>
            </SortableItem>
          ))}
        </Sortable>
      </div>
    );
  }
});

Grid.test("renders all grid items", async ({ canvas }) => {
  await expect(canvas.getByText("Hero Image")).toBeVisible();
  await expect(canvas.getByText("Product Specs")).toBeVisible();
  await expect(canvas.getByText("Demo Video")).toBeVisible();
  await expect(canvas.getByText("Audio Guide")).toBeVisible();
  await expect(canvas.getByText("Gallery Photo 1")).toBeVisible();
  await expect(canvas.getByText("Gallery Photo 2")).toBeVisible();
  await expect(canvas.getByText("User Manual")).toBeVisible();
  await expect(canvas.getByText("Background Music")).toBeVisible();
  await expect(canvas.getByText("Feature Highlight")).toBeVisible();
});

Grid.test("renders items in grid layout", async ({ canvasElement }) => {
  const items = canvasElement.querySelectorAll('[data-slot="sortable-item"]');
  await expect(items.length).toBe(9);
});

Grid.test("renders badges for each item type", async ({ canvas }) => {
  const imageBadges = canvas.getAllByText("image");
  await expect(imageBadges).toHaveLength(3);

  const documentBadges = canvas.getAllByText("document");
  await expect(documentBadges).toHaveLength(2);

  const audioBadges = canvas.getAllByText("audio");
  await expect(audioBadges).toHaveLength(3);

  await expect(canvas.getByText("video")).toBeVisible();
});

Grid.test("renders drag handles for grid items", async ({ canvasElement }) => {
  const handles = canvasElement.querySelectorAll('[data-slot="sortable-item-handle"]');
  await expect(handles.length).toBe(9);
});

interface OptionValue {
  id: string;
  value: string;
}
interface OptionGroup {
  id: string;
  name: string;
  values: Array<OptionValue>;
}
const defaultOptionGroups: Array<OptionGroup> = [
  {
    id: "1",
    name: "Colors",
    values: [
      { id: "1-1", value: "White" },
      { id: "1-2", value: "Black" },
      { id: "1-3", value: "Grey" },
      { id: "1-4", value: "Green" }
    ]
  },
  {
    id: "2",
    name: "Sizes",
    values: [
      { id: "2-1", value: "Small" },
      { id: "2-2", value: "Medium" },
      { id: "2-3", value: "Large" }
    ]
  },
  {
    id: "3",
    name: "Materials",
    values: [
      { id: "3-1", value: "Cotton" },
      { id: "3-2", value: "Polyester" },
      { id: "3-3", value: "Wool" }
    ]
  }
];

export const Nested = meta.story({
  render() {
    const [optionGroups, setOptionGroups] = React.useState<Array<OptionGroup>>(defaultOptionGroups);

    function handleParentReorder(newGroups: Array<OptionGroup>) {
      setOptionGroups(newGroups);
      toast.success("Option groups reordered successfully!", {
        description: `${newGroups.map((group, index) => `${index + 1}. ${group.name}`).join(", ")}`
      });
    }
    function getParentValue(group: OptionGroup) {
      return group.id;
    }
    function getChildValue(value: OptionValue) {
      return value.id;
    }
    function handleChildReorder(groupId: string, newValues: Array<OptionValue>) {
      setOptionGroups((prev) => prev.map((group) => (group.id === groupId ? { ...group, values: newValues } : group)));
      toast.success("Values reordered successfully!", {
        description: newValues.map((value, index) => `${index + 1}. ${value.value}`).join(", ")
      });
    }

    return (
      <div className="mx-auto w-full max-w-sm space-y-6 p-6">
        <Sortable
          className="space-y-4"
          getItemValue={getParentValue}
          onValueChange={handleParentReorder}
          strategy="vertical"
          value={optionGroups}
        >
          {optionGroups.map((group) => (
            <SortableItem key={group.id} value={group.id}>
              <Card className="p-2">
                <CardContent className="p-0">
                  {/* Group Header */}
                  <div className="mb-2 flex items-center gap-2">
                    <SortableItemHandle className="text-muted-foreground hover:text-foreground cursor-grab">
                      <GripVerticalIcon className="h-4 w-4" />
                    </SortableItemHandle>
                    <h3 className="text-sm font-semibold">{group.name}</h3>
                  </div>
                  {/* Option Values - Child Level */}
                  <Sortable
                    className="space-y-2"
                    getItemValue={getChildValue}
                    onValueChange={(newValues) => handleChildReorder(group.id, newValues)}
                    strategy="vertical"
                    value={group.values}
                  >
                    {group.values.map((value) => (
                      <SortableItem key={value.id} value={value.id}>
                        <div className="border-border flex items-center gap-2 rounded border p-1.5">
                          <SortableItemHandle className="text-muted-foreground hover:text-foreground cursor-grab">
                            <GripVerticalIcon className="h-4 w-4" />
                          </SortableItemHandle>
                          <span className="flex-1 text-sm">{value.value}</span>
                        </div>
                      </SortableItem>
                    ))}
                  </Sortable>
                </CardContent>
              </Card>
            </SortableItem>
          ))}
        </Sortable>
      </div>
    );
  }
});

Nested.test("renders all option groups", async ({ canvas }) => {
  await expect(canvas.getByText("Colors")).toBeVisible();
  await expect(canvas.getByText("Sizes")).toBeVisible();
  await expect(canvas.getByText("Materials")).toBeVisible();
});

Nested.test("renders nested option values", async ({ canvas }) => {
  await expect(canvas.getByText("White")).toBeVisible();
  await expect(canvas.getByText("Black")).toBeVisible();
  await expect(canvas.getByText("Grey")).toBeVisible();
  await expect(canvas.getByText("Green")).toBeVisible();
  await expect(canvas.getByText("Small")).toBeVisible();
  await expect(canvas.getByText("Medium")).toBeVisible();
  await expect(canvas.getByText("Large")).toBeVisible();
  await expect(canvas.getByText("Cotton")).toBeVisible();
  await expect(canvas.getByText("Polyester")).toBeVisible();
  await expect(canvas.getByText("Wool")).toBeVisible();
});

Nested.test("renders drag handles for groups and values", async ({ canvasElement }) => {
  const handles = canvasElement.querySelectorAll('[data-slot="sortable-item-handle"]');
  // 3 group handles + 4 + 3 + 3 = 13 total handles
  await expect(handles.length).toBe(13);
});

Nested.test("renders correct number of child items per group", async ({ canvasElement }) => {
  const sortables = canvasElement.querySelectorAll('[data-slot="sortable"]');
  // 1 parent sortable + 3 child sortables
  await expect(sortables.length).toBe(4);

  const items = canvasElement.querySelectorAll('[data-slot="sortable-item"]');
  // 3 group items + 4 + 3 + 3 = 13 total items
  await expect(items.length).toBe(13);
});

Nested.test("dragging a value reorders only its own group", async ({ canvasElement }) => {
  const colors = getSlots(canvasElement, "sortable")[1] as HTMLElement;
  const handles = getSlots(colors, "sortable-item-handle");
  await dragWithMouse(handles[0] as HTMLElement, handles[1] as HTMLElement);
  await waitFor(() => expect(getOrder(colors)).toEqual(["1-2", "1-1", "1-3", "1-4"]));
  await expect(getOrder(getSlots(canvasElement, "sortable")[2] as HTMLElement)).toEqual(["2-1", "2-2", "2-3"]);
});

export const CustomMove = meta.story({
  render() {
    const [items, setItems] = React.useState<Array<SortableItem>>(defaultItems);
    const [lastMove, setLastMove] = React.useState("Nothing moved yet.");

    return (
      <div className="mx-auto w-full max-w-xl space-y-4 p-6">
        <Sortable
          className="space-y-2"
          getItemValue={(item) => item.id}
          onMove={({ activeIndex, event, overIndex }) => {
            setItems(arrayMove(items, activeIndex, overIndex));
            setLastMove(`Item ${event.active.id} moved from ${activeIndex + 1} to ${overIndex + 1}.`);
          }}
          onValueChange={setItems}
          value={items}
        >
          {items.map((item) => (
            <SortableItem key={item.id} value={item.id}>
              <SortableItemHandle className="bg-background rounded border p-3 text-sm font-medium">
                {item.title}
              </SortableItemHandle>
            </SortableItem>
          ))}
        </Sortable>
        <p className="text-muted-foreground text-sm">{lastMove}</p>
      </div>
    );
  }
});

CustomMove.test("onMove receives the event and both indexes", async ({ canvas, canvasElement }) => {
  const handles = getSlots(canvasElement, "sortable-item-handle");
  await dragWithMouse(handles[0] as HTMLElement, handles[1] as HTMLElement);
  await waitFor(() => expect(canvas.getByText("Item 1 moved from 1 to 2.")).toBeVisible());
  await expect(getOrder(canvasElement)).toEqual(["2", "1", "3", "4", "5"]);
});

CustomMove.test(
  "a dropped item that is missing from value moves nothing",
  {
    render() {
      const [moves, setMoves] = React.useState(0);

      return (
        <>
          <Sortable
            getItemValue={(id: string) => id}
            onMove={() => setMoves(moves + 1)}
            onValueChange={() => setMoves(moves + 1)}
            value={["a", "b"]}
          >
            {["a", "b", "unknown"].map((id) => (
              <SortableItem key={id} value={id}>
                <SortableItemHandle className="p-3">{id}</SortableItemHandle>
              </SortableItem>
            ))}
          </Sortable>
          <p>Moves: {moves}</p>
        </>
      );
    }
  },
  async ({ canvas, canvasElement }) => {
    const [root] = getSlots(canvasElement, "sortable");
    const to = getCenter(canvas.getByText("a"));

    fireEvent.mouseDown(canvas.getByText("unknown"), { button: 0, ...getCenter(canvas.getByText("unknown")) });
    fireEvent.mouseMove(document, to);
    await waitFor(() => expect(root).toHaveAttribute("data-dragging", "true"));
    // The first move only starts the drag.
    fireEvent.mouseMove(document, to);
    await nextFrame();
    fireEvent.mouseUp(document, to);
    await waitFor(() => expect(root).toHaveAttribute("data-dragging", "false"));
    await expect(canvas.getByText("Moves: 0")).toBeVisible();
  }
);

CustomMove.test(
  "an item keeps moving when it gets its own ref and style",
  {
    render() {
      const [items, setItems] = React.useState(["a", "b", "c"]);
      const [tagName, setTagName] = React.useState("");

      return (
        <>
          <Sortable getItemValue={(id) => id} onValueChange={setItems} value={items}>
            {items.map((id) => (
              <SortableItem
                key={id}
                ref={(node) => {
                  if (node) setTagName(node.tagName);
                }}
                style={{ paddingTop: 4 }}
                value={id}
              >
                <SortableItemHandle className="p-3">{id}</SortableItemHandle>
              </SortableItem>
            ))}
          </Sortable>
          <p>Ref: {tagName}</p>
        </>
      );
    }
  },
  async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("Ref: DIV")).toBeVisible();
    await expect(getSlots(canvasElement, "sortable-item")[0]).toHaveStyle({ paddingTop: "4px" });

    await dragWithMouse(canvas.getByText("a"), canvas.getByText("b"));
    await waitFor(() => expect(getOrder(canvasElement)).toEqual(["b", "a", "c"]));
  }
);

const scoredTricks = [
  { difficulty: "Expert", id: "1", points: 9000, title: "The 900" },
  { difficulty: "Advanced", id: "2", points: 4000, title: "Indy Backflip" },
  { difficulty: "Intermediate", id: "3", points: 1500, title: "Pizza Guy" },
  { difficulty: "Expert", id: "4", points: 5000, title: "360 Varial McTwist" }
];

export const WithHandle = meta.story({
  render() {
    const [tricks, setTricks] = React.useState(scoredTricks);

    return (
      <Sortable
        getItemLabel={(item) => item.title}
        getItemValue={(item) => item.id}
        onValueChange={setTricks}
        value={tricks}
      >
        <Table className="rounded-none border">
          <TableHeader>
            <TableRow className="bg-accent/50">
              <TableHead className="w-12.5 bg-transparent" />
              <TableHead className="bg-transparent">Trick</TableHead>
              <TableHead className="bg-transparent">Difficulty</TableHead>
              <TableHead className="bg-transparent text-right">Points</TableHead>
            </TableRow>
          </TableHeader>
          <SortableContent asChild>
            <TableBody>
              {tricks.map((trick) => (
                <SortableItem asChild key={trick.id} value={trick.id}>
                  <TableRow>
                    <TableCell className="w-12.5">
                      <SortableItemHandle aria-label={`Reorder ${trick.title}`} asChild>
                        <Button className="size-8" size="icon" variant="ghost">
                          <GripVerticalIcon className="h-4 w-4" />
                        </Button>
                      </SortableItemHandle>
                    </TableCell>
                    <TableCell className="font-medium">{trick.title}</TableCell>
                    <TableCell className="text-muted-foreground">{trick.difficulty}</TableCell>
                    <TableCell className="text-muted-foreground text-right">{trick.points}</TableCell>
                  </TableRow>
                </SortableItem>
              ))}
            </TableBody>
          </SortableContent>
        </Table>
        <SortableOverlay>
          <div className="bg-primary/10 size-full rounded-none" />
        </SortableOverlay>
      </Sortable>
    );
  }
});

WithHandle.test("Tab reaches each handle and rows keep their role", async ({ canvas, canvasElement, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Reorder The 900" })).toHaveFocus();
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Reorder Indy Backflip" })).toHaveFocus();

  const [row] = getSlots(canvasElement, "sortable-item");
  await expect(row?.tagName).toBe("TR");
  await expect(row).not.toHaveAttribute("role");
  await expect(row).not.toHaveAttribute("tabindex");
});

WithHandle.test(
  "Space and the arrow keys move a row, and each step is announced",
  async ({ canvas, canvasElement, userEvent }) => {
    canvas.getByRole("button", { name: "Reorder The 900" }).focus();

    await userEvent.keyboard("[Space]");
    await canvas.findByText(
      "Grabbed The 900, position 1 of 4. Use the up and down arrow keys to move it, Space or Enter to drop it, or Escape to cancel."
    );
    await nextFrame();

    await userEvent.keyboard("[ArrowDown]");
    await canvas.findByText("The 900, position 2 of 4.");

    await userEvent.keyboard("[Space]");
    await canvas.findByText("Dropped The 900 at position 2 of 4.");
    await waitFor(() => expect(getOrder(canvasElement)).toEqual(["2", "1", "3", "4"]));
  }
);

WithHandle.test("Escape cancels the move", async ({ canvas, canvasElement, userEvent }) => {
  canvas.getByRole("button", { name: "Reorder The 900" }).focus();

  await userEvent.keyboard("[Enter]");
  await canvas.findByText(/^Grabbed The 900/);
  await nextFrame();
  await userEvent.keyboard("[ArrowDown]");
  await canvas.findByText("The 900, position 2 of 4.");

  await userEvent.keyboard("[Escape]");
  await canvas.findByText("Cancelled. The 900 is back at position 1 of 4.");
  await expect(getOrder(canvasElement)).toEqual(["1", "2", "3", "4"]);
});

WithHandle.test("dragging a handle reorders the rows", async ({ canvas, canvasElement }) => {
  await dragWithMouse(
    canvas.getByRole("button", { name: "Reorder The 900" }),
    canvas.getByRole("button", { name: "Reorder Pizza Guy" })
  );
  await waitFor(() => expect(getOrder(canvasElement)).toEqual(["2", "3", "1", "4"]));
});

export const PlaceholderOverlay = meta.story({
  render() {
    const [tricks, setTricks] = React.useState(defaultTricks);

    return (
      <Sortable getItemValue={(item) => item.id} onValueChange={setTricks} orientation="mixed" value={tricks}>
        <SortableContent className="grid auto-rows-fr grid-cols-3 gap-2.5">
          {tricks.map((trick) => (
            <SortableItem asChild asHandle key={trick.id} value={trick.id}>
              <div className="bg-muted text-foreground flex size-full flex-col gap-1 rounded border p-4 shadow-sm">
                <div className="text-sm leading-tight font-medium sm:text-base">{trick.title}</div>
                <span className="text-muted-foreground line-clamp-2 hidden text-sm sm:inline-block">
                  {trick.description}
                </span>
              </div>
            </SortableItem>
          ))}
        </SortableContent>
        <SortableOverlay>
          <div className="bg-primary/10 size-full rounded" />
        </SortableOverlay>
      </Sortable>
    );
  }
});

PlaceholderOverlay.test("the overlay has the size of the dragged card and no copy of it", async ({ canvasElement }) => {
  const [item] = getSlots(canvasElement, "sortable-item");
  const { clientX, clientY } = getCenter(item as HTMLElement);

  fireEvent.mouseDown(item as HTMLElement, { button: 0, clientX, clientY });
  fireEvent.mouseMove(document, { clientX: clientX + 10, clientY });
  await waitFor(() => expect(document.querySelector(".bg-primary\\/10")).toBeVisible());
  await expect(document.querySelector<HTMLElement>(".bg-primary\\/10")?.offsetWidth).toBe(item?.offsetWidth);
  await expect(screen.getAllByText("The 900")).toHaveLength(1);
  fireEvent.mouseUp(document, { clientX, clientY });
});

export const PrimitiveValues = meta.story({
  render() {
    const [tricks, setTricks] = React.useState(defaultTricks.map((trick) => trick.title));

    return (
      <Sortable getItemValue={(trick) => trick} onValueChange={setTricks} orientation="mixed" value={tricks}>
        <SortableContent className="grid grid-cols-3 gap-2.5">
          {tricks.map((trick) => (
            <SortableItem asChild asHandle key={trick} value={trick}>
              <div className="bg-muted flex size-full flex-col items-center justify-center rounded border p-8 text-center shadow-xs">
                <div className="text-sm leading-tight font-medium sm:text-base">{trick}</div>
              </div>
            </SortableItem>
          ))}
        </SortableContent>
        <SortableOverlay>
          {(activeItem) => (
            <SortableItem asChild value={String(activeItem.value)}>
              <div className="bg-muted flex size-full flex-col items-center justify-center rounded border p-8 text-center shadow-xs">
                <div className="text-sm leading-tight font-medium sm:text-base">{activeItem.value}</div>
              </div>
            </SortableItem>
          )}
        </SortableOverlay>
      </Sortable>
    );
  }
});

export const HorizontalOrientation = meta.story({
  render() {
    const [columns, setColumns] = React.useState(["Name", "Status", "Owner", "Due date"]);

    return (
      <Sortable getItemValue={(column) => column} onValueChange={setColumns} orientation="horizontal" value={columns}>
        <SortableContent className="flex gap-2">
          {columns.map((column) => (
            <SortableItem
              asHandle
              className="bg-background rounded border px-3 py-2 text-sm font-medium"
              key={column}
              value={column}
            >
              {column}
            </SortableItem>
          ))}
        </SortableContent>
        <SortableOverlay>
          <div className="bg-primary/10 size-full rounded" />
        </SortableOverlay>
      </Sortable>
    );
  }
});

HorizontalOrientation.test("Arrow Right moves an item one place", async ({ canvas, canvasElement, userEvent }) => {
  canvas.getByRole("button", { name: "Name" }).focus();

  await userEvent.keyboard("[Space]");
  await canvas.findByText(/^Grabbed Name, position 1 of 4\. Use the left and right arrow keys/);
  await nextFrame();
  await userEvent.keyboard("[ArrowRight]");
  await canvas.findByText("Name, position 2 of 4.");
  await userEvent.keyboard("[Enter]");
  await waitFor(() => expect(getOrder(canvasElement)).toEqual(["Status", "Name", "Owner", "Due date"]));
});

export const DisabledItem = meta.story({
  render() {
    const [steps, setSteps] = React.useState(["Build", "Test", "Deploy"]);

    return (
      <Sortable getItemValue={(step) => step} onValueChange={setSteps} value={steps}>
        <SortableContent className="mx-auto w-full max-w-sm space-y-2">
          {steps.map((step) => (
            <SortableItem
              className="bg-background flex items-center gap-2 rounded border p-2 text-sm font-medium"
              disabled={step === "Deploy"}
              key={step}
              value={step}
            >
              <SortableItemHandle aria-label={`Reorder ${step}`} asChild>
                <Button size="icon-sm" variant="ghost">
                  <GripVerticalIcon />
                </Button>
              </SortableItemHandle>
              {step}
            </SortableItem>
          ))}
        </SortableContent>
        <SortableOverlay>
          <div className="bg-primary/10 size-full rounded" />
        </SortableOverlay>
      </Sortable>
    );
  }
});

DisabledItem.test("the handle of a disabled item is disabled", async ({ canvas, canvasElement }) => {
  await expect(canvas.getByRole("button", { name: "Reorder Deploy" })).toBeDisabled();
  await expect(canvas.getByRole("button", { name: "Reorder Build" })).toBeEnabled();
  await expect(getSlots(canvasElement, "sortable-item")[2]).toHaveAttribute("data-disabled", "");
});

export const FlatCursor = meta.story({
  render() {
    const [layers, setLayers] = React.useState(["Header", "Content", "Footer"]);

    return (
      <Sortable flatCursor getItemValue={(layer) => layer} onValueChange={setLayers} value={layers}>
        <SortableContent className="mx-auto w-full max-w-sm space-y-2">
          {layers.map((layer) => (
            <SortableItem
              asHandle
              className="bg-background rounded border px-3 py-2 text-sm font-medium"
              key={layer}
              value={layer}
            >
              {layer}
            </SortableItem>
          ))}
        </SortableContent>
        <SortableOverlay>
          <div className="bg-primary/10 size-full rounded" />
        </SortableOverlay>
      </Sortable>
    );
  }
});

FlatCursor.test("the cursor stays the default one, also during a drag", async ({ canvas, canvasElement }) => {
  const [root] = getSlots(canvasElement, "sortable");
  const item = canvas.getByRole("button", { name: "Header" });
  await expect(item).toHaveStyle({ cursor: "default" });

  const { clientX, clientY } = getCenter(item);
  fireEvent.mouseDown(item, { button: 0, clientX, clientY });
  fireEvent.mouseMove(document, { clientX, clientY: clientY + 10 });
  await waitFor(() => expect(root).toHaveAttribute("data-dragging", "true"));
  await expect(root).not.toHaveStyle({ cursor: "grabbing" });
  fireEvent.mouseUp(document, { clientX, clientY });
});
