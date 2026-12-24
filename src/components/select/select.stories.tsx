import { ChartBarIcon, ChartLineIcon, ChartPieIcon } from "lucide-react";
import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Switch
} from "~/components";

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator } from "./index";

const meta = preview.meta({
  args: {
    onOpenChange: fn(),
    onValueChange: fn()
  },
  argTypes: {
    asChild: { control: false },
    autoComplete: { control: "text" },
    children: { control: false },
    defaultOpen: { control: false },
    defaultValue: { control: false },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    form: { control: "text" },
    invalid: { control: "boolean" },
    name: { control: "text" },
    open: { control: false },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    size: { control: "inline-radio", options: ["default", "sm"] },
    value: { control: false }
  },
  component: Select,
  subcomponents: { SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator },
  tags: ["new", "!autodocs"],
  title: "Components/Select"
});

export const Playground = meta.story({
  args: {
    className: "w-full max-w-48",
    disabled: false,
    invalid: false,
    placeholder: "Select a fruit",
    required: false,
    size: "default"
  },
  render(args) {
    return (
      <Select {...args} aria-label="Fruit">
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="blueberry">Blueberry</SelectItem>
            <SelectItem value="grapes">Grapes</SelectItem>
            <SelectItem value="pineapple">Pineapple</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    );
  }
});

Playground.test(
  "Clicking an item selects it, reports its value and closes the list",
  async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" });
    await expect(trigger).toHaveTextContent("Select a fruit");

    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(await screen.findByRole("option", { name: "Banana" }));

    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent("Banana");
    await expect(args.onValueChange).toHaveBeenCalledExactlyOnceWith("banana");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  }
);

Playground.test("Arrow keys, Home and End move between items and Enter selects", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await userEvent.tab();
  await expect(trigger).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");

  await waitFor(() => expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus());
  await userEvent.keyboard("{ArrowDown}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Banana" })).toHaveFocus());
  await userEvent.keyboard("{End}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Pineapple" })).toHaveFocus());
  await userEvent.keyboard("{ArrowUp}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Grapes" })).toHaveFocus());
  await userEvent.keyboard("{Home}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus());

  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(trigger).toHaveTextContent("Apple"));
});

Playground.test("Space opens the list and selects the focused item", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await userEvent.tab();
  await userEvent.keyboard(" ");
  await waitFor(() => expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus());
  await userEvent.keyboard(" ");
  await waitFor(() => expect(trigger).toHaveTextContent("Apple"));
});

Playground.test("Typing in the open list moves focus to the matching item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox"));
  await screen.findByRole("listbox");
  await userEvent.keyboard("gr");
  await waitFor(() => expect(screen.getByRole("option", { name: "Grapes" })).toHaveFocus());
});

Playground.test("Typing on the closed trigger selects the matching item", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await userEvent.tab();
  await userEvent.keyboard("p");
  await waitFor(() => expect(trigger).toHaveTextContent("Pineapple"));
  await expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

Playground.test("Escape closes the list, keeps the value and returns focus", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await userEvent.click(trigger);
  await screen.findByRole("listbox");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(trigger).toHaveFocus());
  await expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  await expect(args.onValueChange).not.toHaveBeenCalled();
});

Playground.test("Keyboard focus shows a 3px ring", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await expect(getComputedStyle(trigger).boxShadow).not.toContain("3px");
  await userEvent.tab();
  await expect(getComputedStyle(trigger).boxShadow).toContain("3px");
});

export const DefaultValue = meta.story({
  render: () => (
    <Select aria-label="Fruit" className="w-full max-w-48" defaultValue="blueberry">
      <SelectContent>
        <SelectGroup>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

DefaultValue.test("The list opens with the selected item checked and focused", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("combobox")).toHaveTextContent("Blueberry");
  await userEvent.click(canvas.getByRole("combobox"));
  const selected = await screen.findByRole("option", { name: "Blueberry" });
  await waitFor(() => expect(selected).toHaveFocus());
  await expect(selected).toHaveAttribute("data-state", "checked");
  await expect(screen.getByRole("option", { name: "Apple" })).toHaveAttribute("data-state", "unchecked");
});

export const Controlled = meta.story({
  render: function ControlledSelect() {
    const [value, setValue] = React.useState("");

    return (
      <div className="flex max-w-48 flex-col gap-4">
        <Select
          aria-label="Theme"
          className="w-full"
          onValueChange={setValue}
          placeholder="Select a theme"
          value={value}
        >
          <SelectContent>
            <SelectGroup>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <FieldDescription role="status">Current theme: {value || "none"}</FieldDescription>
        <Button onClick={() => setValue("")} size="sm" variant="outline">
          Clear
        </Button>
      </div>
    );
  }
});

Controlled.test(
  "The text follows the value and an empty string shows the placeholder again",
  async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Dark" }));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Current theme: dark"));
    await expect(trigger).toHaveTextContent("Dark");

    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(trigger).toHaveTextContent("Select a theme");
    await expect(canvas.getByRole("status")).toHaveTextContent("Current theme: none");
  }
);

export const AlignItemWithTrigger = meta.story({
  render: function SelectAlignItem() {
    const [alignItemWithTrigger, setAlignItemWithTrigger] = React.useState(true);

    return (
      <FieldGroup className="w-full max-w-xs">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="align-item">Align Item</FieldLabel>
            <FieldDescription>Toggle to align the item with the trigger.</FieldDescription>
          </FieldContent>
          <Switch checked={alignItemWithTrigger} id="align-item" onCheckedChange={setAlignItemWithTrigger} />
        </Field>
        <Field>
          <Select aria-label="Fruit" defaultValue="banana">
            <SelectContent position={alignItemWithTrigger ? "item-aligned" : "popper"}>
              <SelectGroup>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="blueberry">Blueberry</SelectItem>
                <SelectItem value="grapes">Grapes</SelectItem>
                <SelectItem value="pineapple">Pineapple</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </FieldGroup>
    );
  }
});

AlignItemWithTrigger.test(
  "The selected item opens over the trigger without animation",
  async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox");
    const { top, bottom } = trigger.getBoundingClientRect();
    await userEvent.click(trigger);
    const option = await screen.findByRole("option", { name: "Banana" });
    await waitFor(async () => {
      const rect = option.getBoundingClientRect();
      const middle = (rect.top + rect.bottom) / 2;
      await expect(middle).toBeGreaterThan(top);
      await expect(middle).toBeLessThan(bottom);
    });
    await expect(getComputedStyle(screen.getByRole("listbox")).animationName).toBe("none");
  }
);

AlignItemWithTrigger.test(
  "The popper list opens below the trigger with an animation",
  async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("switch", { name: "Align Item" }));
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    const listbox = await screen.findByRole("listbox");
    await expect(getComputedStyle(listbox).animationName).toBe("enter");
    await waitFor(() =>
      expect(listbox.getBoundingClientRect().top).toBeGreaterThanOrEqual(trigger.getBoundingClientRect().bottom)
    );
  }
);

export const Groups = meta.story({
  render: () => (
    <Select aria-label="Food" className="w-full max-w-48" placeholder="Select a fruit">
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="broccoli">Broccoli</SelectItem>
          <SelectItem value="spinach">Spinach</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

Groups.test("Each group is named by its label", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox"));
  const vegetables = await screen.findByRole("group", { name: "Vegetables" });
  await expect(vegetables).toContainElement(screen.getByRole("option", { name: "Carrot" }));
  await expect(screen.getByRole("group", { name: "Fruits" })).not.toContainElement(
    screen.getByRole("option", { name: "Carrot" })
  );
});

export const Scrollable = meta.story({
  render: () => (
    <Select aria-label="Timezone" className="w-full max-w-64" placeholder="Select a timezone">
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="est">Eastern Standard Time</SelectItem>
          <SelectItem value="cst">Central Standard Time</SelectItem>
          <SelectItem value="mst">Mountain Standard Time</SelectItem>
          <SelectItem value="pst">Pacific Standard Time</SelectItem>
          <SelectItem value="akst">Alaska Standard Time</SelectItem>
          <SelectItem value="hst">Hawaii Standard Time</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Europe & Africa</SelectLabel>
          <SelectItem value="gmt">Greenwich Mean Time</SelectItem>
          <SelectItem value="cet">Central European Time</SelectItem>
          <SelectItem value="eet">Eastern European Time</SelectItem>
          <SelectItem value="west">Western European Summer Time</SelectItem>
          <SelectItem value="cat">Central Africa Time</SelectItem>
          <SelectItem value="eat">East Africa Time</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="msk">Moscow Time</SelectItem>
          <SelectItem value="ist">India Standard Time</SelectItem>
          <SelectItem value="cst_china">China Standard Time</SelectItem>
          <SelectItem value="jst">Japan Standard Time</SelectItem>
          <SelectItem value="kst">Korea Standard Time</SelectItem>
          <SelectItem value="ist_indonesia">Indonesia Central Standard Time</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Australia & Pacific</SelectLabel>
          <SelectItem value="awst">Australian Western Standard Time</SelectItem>
          <SelectItem value="acst">Australian Central Standard Time</SelectItem>
          <SelectItem value="aest">Australian Eastern Standard Time</SelectItem>
          <SelectItem value="nzst">New Zealand Standard Time</SelectItem>
          <SelectItem value="fjt">Fiji Time</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>South America</SelectLabel>
          <SelectItem value="art">Argentina Time</SelectItem>
          <SelectItem value="bot">Bolivia Time</SelectItem>
          <SelectItem value="brt">Brasilia Time</SelectItem>
          <SelectItem value="clt">Chile Standard Time</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

Scrollable.test("End scrolls to the last item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox"));
  const listbox = await screen.findByRole("listbox");
  await userEvent.keyboard("{End}");
  const last = screen.getByRole("option", { name: "Chile Standard Time" });
  await waitFor(() => expect(last).toHaveFocus());
  await waitFor(() =>
    expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(listbox.getBoundingClientRect().bottom)
  );
});

export const WithIcons = meta.story({
  render: () => (
    <Select
      aria-label="Chart type"
      placeholder={
        <>
          <ChartLineIcon />
          Chart Type
        </>
      }
    >
      <SelectContent>
        <SelectGroup>
          <SelectItem value="line">
            <ChartLineIcon />
            Line
          </SelectItem>
          <SelectItem value="bar">
            <ChartBarIcon />
            Bar
          </SelectItem>
          <SelectItem value="pie">
            <ChartPieIcon />
            Pie
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

WithIcons.test("The trigger shows the icon of the selected item", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole("option", { name: "Pie" }));
  await waitFor(() => expect(trigger).toHaveTextContent("Pie"));
  await expect(trigger.querySelector("[data-slot=select-value] .lucide-chart-pie")).toBeVisible();
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Select aria-label="Rows per page, default size" defaultValue="25">
        <SelectContent>
          <SelectItem value="10">10 rows</SelectItem>
          <SelectItem value="25">25 rows</SelectItem>
          <SelectItem value="50">50 rows</SelectItem>
        </SelectContent>
      </Select>
      <Select aria-label="Rows per page, small size" defaultValue="25" size="sm">
        <SelectContent>
          <SelectItem value="10">10 rows</SelectItem>
          <SelectItem value="25">25 rows</SelectItem>
          <SelectItem value="50">50 rows</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
});

Sizes.test("Items without a group keep the padding of the list", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox", { name: /default size/ }));
  const listbox = await screen.findByRole("listbox");
  await Promise.all(listbox.getAnimations().map((animation) => animation.finished));
  const gap = screen.getByRole("option", { name: "10 rows" }).getBoundingClientRect().left;
  await expect(gap - listbox.getBoundingClientRect().left).toBe(4);
});

export const Disabled = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Select aria-label="Fruit" className="w-48" disabled placeholder="Select a fruit">
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select aria-label="Fruit in season" className="w-48" placeholder="Select a fruit">
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="blueberry">Blueberry</SelectItem>
            <SelectItem disabled value="grapes">
              Grapes
            </SelectItem>
            <SelectItem value="pineapple">Pineapple</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
});

Disabled.test("A disabled select is announced as disabled", async ({ canvas }) => {
  await expect(canvas.getByRole("combobox", { name: "Fruit" })).toBeDisabled();
});

Disabled.test("Arrow keys skip a disabled item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox", { name: "Fruit in season" }));
  await expect(await screen.findByRole("option", { name: "Grapes" })).toHaveAttribute("aria-disabled", "true");
  await userEvent.keyboard("{End}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Pineapple" })).toHaveFocus());
  await userEvent.keyboard("{ArrowUp}");
  await waitFor(() => expect(screen.getByRole("option", { name: "Blueberry" })).toHaveFocus());
});

export const Invalid = meta.story({
  render: () => (
    <Field className="w-full max-w-48" data-invalid>
      <FieldLabel htmlFor="invalid-fruit">Fruit</FieldLabel>
      <Select aria-describedby="invalid-fruit-error" id="invalid-fruit" invalid placeholder="Select a fruit">
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="blueberry">Blueberry</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError id="invalid-fruit-error">Please select a fruit.</FieldError>
    </Field>
  )
});

Invalid.test("Is announced as invalid with its message and shows the error ring", async ({ canvas }) => {
  const trigger = canvas.getByRole("combobox", { name: "Fruit" });
  await expect(trigger).toBeInvalid();
  await expect(trigger).toHaveAccessibleDescription("Please select a fruit.");
  await expect(getComputedStyle(trigger).boxShadow).toContain("3px");
});

export const InForm = meta.story({
  render: function SelectInForm() {
    const [submitted, setSubmitted] = React.useState<string>();

    return (
      <form
        className="max-w-xs"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(String(new FormData(event.currentTarget).get("department")));
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-department">Department</FieldLabel>
            <Select id="form-department" name="department" placeholder="Choose a department" required>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldDescription>The team you will join.</FieldDescription>
          </Field>
          <Button type="submit">Continue</Button>
          {submitted && <FieldDescription role="status">Selected department: {submitted}</FieldDescription>}
        </FieldGroup>
      </form>
    );
  }
});

InForm.test("The form is not submitted until an item is selected", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox", { name: "Department" });
  await expect(trigger).toBeRequired();
  await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
  await expect(canvas.queryByRole("status")).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole("option", { name: "Design" }));
  await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
  await expect(await canvas.findByRole("status")).toHaveTextContent("Selected department: design");
});

export const RightToLeft = meta.story({
  render: () => (
    <Select aria-label="فاكهة" className="w-32" defaultValue="apple" dir="rtl" placeholder="اختر فاكهة">
      <SelectContent>
        <SelectGroup>
          <SelectLabel>الفواكه</SelectLabel>
          <SelectItem value="apple">تفاح</SelectItem>
          <SelectItem value="banana">موز</SelectItem>
          <SelectItem value="blueberry">توت أزرق</SelectItem>
          <SelectItem value="grapes">عنب</SelectItem>
          <SelectItem value="pineapple">أناناس</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>الخضروات</SelectLabel>
          <SelectItem value="carrot">جزر</SelectItem>
          <SelectItem value="broccoli">بروكلي</SelectItem>
          <SelectItem value="spinach">سبانخ</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

RightToLeft.test("The arrow and the check mark are on the left", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("combobox");
  const middleOf = (element: Element) => {
    const { left, right } = element.getBoundingClientRect();
    return (left + right) / 2;
  };
  await expect(middleOf(trigger.querySelector("svg") as Element)).toBeLessThan(middleOf(trigger));

  await userEvent.click(trigger);
  const selected = await screen.findByRole("option", { name: "تفاح" });
  await expect(middleOf(selected.querySelector("svg") as Element)).toBeLessThan(middleOf(selected));
});
