import { GlobeIcon } from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button, InputGroupAddon, Item, ItemContent, ItemDescription, ItemTitle } from "~/components";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor
} from "./index";

const meta = preview.meta({
  component: ComboboxInput,
  subcomponents: { Combobox, ComboboxChip, ComboboxContent },
  tags: ["new", "!autodocs"],
  title: "Components/Combobox"
});

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const;

export const Playground = meta.story({
  args: {
    disabled: false,
    placeholder: "Select a framework",
    showClear: false,
    showTrigger: true
  },
  render(args) {
    return (
      <Combobox items={frameworks}>
        <ComboboxInput {...args} />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

Playground.test("Renders the placeholder from args and the trigger button", async ({ canvas, args }) => {
  await expect(canvas.getByPlaceholderText(String(args.placeholder))).toBeVisible();
  await expect(canvas.getByRole("button", { hidden: true })).toHaveAttribute("data-slot", "input-group-button");
});

export const SingleSelect = meta.story({
  name: "Single Select",
  render: () => {
    return (
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

SingleSelect.test("renders combobox input with placeholder", async ({ canvas }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await expect(input).toBeVisible();
});

SingleSelect.test("opens dropdown on input click and shows all options", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await userEvent.click(input);

  await waitFor(async () => {
    const options = screen.queryAllByRole("option");
    await expect(options.length).toBe(frameworks.length);
  });
});

SingleSelect.test("filters options while typing", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);

  await step("Open dropdown", async () => {
    await userEvent.click(input);
  });

  await step("Type to filter", async () => {
    await userEvent.type(input, "Next");
    await waitFor(async () => {
      const options = screen.queryAllByRole("option");
      await expect(options).toHaveLength(1);
      await expect(options[0]).toHaveTextContent("Next.js");
    });
  });
});

SingleSelect.test("selects an option on click and updates input value", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);

  await step("Open dropdown", async () => {
    await userEvent.click(input);
  });

  await step("Click Remix option", async () => {
    const option = await screen.findByRole("option", { name: /remix/i });
    await userEvent.click(option);
  });

  await step("Verify input shows selected value", async () => {
    await expect(input).toHaveValue("Remix");
  });
});

SingleSelect.test("Arrow Down opens the list and sets aria-expanded", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await userEvent.tab();
  await expect(input).toHaveFocus();
  await expect(input).toHaveAttribute("aria-expanded", "false");

  await userEvent.keyboard("{ArrowDown}");

  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(frameworks.length);
    await expect(input).toHaveAttribute("aria-expanded", "true");
  });
});

SingleSelect.test("Arrow Down then Enter selects the highlighted item", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  let highlighted = "";

  await step("Open the list and move the highlight", async () => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(async () => {
      await expect(screen.queryAllByRole("option")).toHaveLength(frameworks.length);
    });
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(async () => {
      const option = screen.queryAllByRole("option").find((opt) => opt.hasAttribute("data-highlighted"));
      await expect(option).not.toBeUndefined();
      highlighted = option?.textContent ?? "";
    });
  });

  await step("Press Enter", async () => {
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveValue(highlighted);
  });
});

SingleSelect.test("Escape closes the list", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await userEvent.click(input);
  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(frameworks.length);
  });

  await userEvent.keyboard("{Escape}");

  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(0);
    await expect(input).toHaveAttribute("aria-expanded", "false");
  });
});

const languages = ["TypeScript", "JavaScript", "Python", "Rust", "Go", "Java"] as const;

export const MultipleSelect = meta.story({
  name: "Multiple Select",
  render: () => {
    const [value, setValue] = React.useState<string[]>([]);
    const anchor = useComboboxAnchor();

    return (
      <div className="w-full max-w-xs">
        <Combobox items={languages} multiple onValueChange={setValue} value={value}>
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {value.map((item) => (
                <ComboboxChip key={item}>{item}</ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxChipsInput placeholder="Add language" />
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    );
  }
});

MultipleSelect.test("renders chips input with placeholder", async ({ canvas }) => {
  const input = canvas.getByPlaceholderText(/add language/i);
  await expect(input).toBeVisible();
});

MultipleSelect.test("selects multiple items and renders chips", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/add language/i);

  await step("Click input to open dropdown", async () => {
    await userEvent.click(input);
  });

  await step("Select TypeScript", async () => {
    await waitFor(() => expect(screen.getByRole("option", { name: /typescript/i })).toBeInTheDocument());
    await userEvent.click(screen.getByRole("option", { name: /typescript/i }));
  });

  await step("Select Python", async () => {
    await waitFor(() => expect(screen.getByRole("option", { name: /python/i })).toBeInTheDocument());
    await userEvent.click(screen.getByRole("option", { name: /python/i }));
  });

  await step("Verify chips are rendered", async () => {
    await expect(canvas.getByText("TypeScript")).toBeVisible();
    await expect(canvas.getByText("Python")).toBeVisible();
  });
});

MultipleSelect.test("chip has remove button", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/add language/i);

  await step("Select Rust", async () => {
    await userEvent.click(input);
    await waitFor(() => expect(screen.getByRole("option", { name: /rust/i })).toBeInTheDocument());
    await userEvent.click(screen.getByRole("option", { name: /rust/i }));
  });

  await step("Chip and its remove button are visible", async () => {
    const chip = canvas.getByText("Rust");
    await expect(chip).toBeVisible();
    const chipContainer = chip.closest('[data-slot="combobox-chip"]');
    const removeBtn = chipContainer?.querySelector('[data-slot="combobox-chip-remove"]');
    await expect(removeBtn).not.toBeNull();
  });
});

MultipleSelect.test("Backspace in the empty input removes the last chip", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/add language/i);

  await step("Select Rust and Go", async () => {
    await userEvent.click(input);
    await userEvent.click(await screen.findByRole("option", { name: /rust/i }));
    await userEvent.click(await screen.findByRole("option", { name: /^go$/i }));
    await expect(canvas.getByText("Go")).toBeVisible();
  });

  await step("Press Backspace", async () => {
    await userEvent.keyboard("{Escape}");
    await userEvent.click(input);
    await userEvent.keyboard("{Backspace}");
    await waitFor(async () => {
      await expect(canvas.queryByText("Go")).toBeNull();
      await expect(canvas.getByText("Rust")).toBeVisible();
    });
  });
});

const timezones = [
  {
    items: ["(GMT-5) New York", "(GMT-8) Los Angeles", "(GMT-6) Chicago"],
    value: "Americas"
  },
  {
    items: ["(GMT+0) London", "(GMT+1) Paris", "(GMT+1) Berlin"],
    value: "Europe"
  },
  {
    items: ["(GMT+9) Tokyo", "(GMT+8) Shanghai", "(GMT+8) Singapore"],
    value: "Asia/Pacific"
  }
] as const;

export const Groups = meta.story({
  render: () => {
    return (
      <Combobox items={timezones}>
        <ComboboxInput placeholder="Select a timezone" />
        <ComboboxContent>
          <ComboboxEmpty>No timezones found.</ComboboxEmpty>
          <ComboboxList>
            {(group, index) => (
              <ComboboxGroup items={group.items} key={group.value}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
                {index < timezones.length - 1 && <ComboboxSeparator />}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

Groups.test("opens dropdown and renders group labels", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a timezone/i);
  await userEvent.click(input);

  await waitFor(async () => {
    await expect(screen.getByText("Americas")).toBeVisible();
    await expect(screen.getByText("Europe")).toBeVisible();
    await expect(screen.getByText("Asia/Pacific")).toBeVisible();
  });
});

Groups.test("selects item from specific group and updates input value", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/select a timezone/i);

  await step("Open dropdown", async () => {
    await userEvent.click(input);
  });

  await step("Select London from Europe group", async () => {
    await waitFor(() => expect(screen.getByRole("option", { name: /london/i })).toBeInTheDocument());
    await userEvent.click(screen.getByRole("option", { name: /london/i }));
  });

  await step("Verify input displays selected value", async () => {
    await expect(input).toHaveValue("(GMT+0) London");
  });
});

export const WithClear = meta.story({
  name: "With Clear",
  render: () => {
    return (
      <Combobox defaultValue={frameworks[0]} items={frameworks}>
        <ComboboxInput placeholder="Select a framework" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

WithClear.test("renders with default value pre-filled", async ({ canvas }) => {
  const input = canvas.getAllByDisplayValue("Next.js").find((element) => element.checkVisibility());
  await expect(input).toBeVisible();
});

WithClear.test("renders clear button with correct data-slot", async ({ canvas }) => {
  const buttons = canvas.getAllByRole("button");
  const clearButton = buttons.find((btn) => btn.getAttribute("data-slot") === "combobox-clear");
  await expect(clearButton).toBeDefined();
  await expect(clearButton!).toBeVisible();
});

WithClear.test("clicking clear button removes the selected value", async ({ canvas, userEvent }) => {
  const buttons = canvas.getAllByRole("button");
  const clearButton = buttons.find((btn) => btn.getAttribute("data-slot") === "combobox-clear");
  await expect(clearButton).toBeDefined();
  await userEvent.click(clearButton!);
  const input = canvas.getByRole("combobox");
  await expect(input).toHaveValue("");
});

export const DisabledCombobox = meta.story({
  name: "Disabled",
  render: () => {
    return (
      <Combobox items={frameworks}>
        <ComboboxInput disabled placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

DisabledCombobox.test("input is disabled", async ({ canvas }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await expect(input).toBeDisabled();
});

DisabledCombobox.test("trigger button is disabled", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { hidden: true })).toBeDisabled();
});

export const WithInputAddon = meta.story({
  name: "With Input Addon",
  render: () => {
    return (
      <Combobox items={timezones}>
        <ComboboxInput placeholder="Select a timezone">
          <InputGroupAddon>
            <GlobeIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent alignOffset={-28} className="w-60">
          <ComboboxEmpty>No timezones found.</ComboboxEmpty>
          <ComboboxList>
            {(group) => (
              <ComboboxGroup items={group.items} key={group.value}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

WithInputAddon.test("renders input group with globe icon addon", async ({ canvas }) => {
  const input = canvas.getByPlaceholderText(/select a timezone/i);
  await expect(input).toBeVisible();
  const group = canvas.getByRole("group");
  const addon = group.querySelector('[data-slot="input-group-addon"]');
  await expect(addon).not.toBeNull();
});

WithInputAddon.test("opens dropdown with grouped timezone options", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a timezone/i);
  await userEvent.click(input);
  await waitFor(async () => {
    const options = screen.queryAllByRole("option");
    await expect(options.length).toBeGreaterThan(0);
  });
});

export const InvalidCombobox = meta.story({
  name: "Invalid",
  render: () => {
    return (
      <Combobox items={frameworks}>
        <ComboboxInput aria-invalid="true" placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

InvalidCombobox.test("input has aria-invalid attribute", async ({ canvas }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await expect(input).toHaveAttribute("aria-invalid", "true");
});

InvalidCombobox.test("combobox still opens when invalid", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await userEvent.click(input);
  await waitFor(async () => {
    const options = screen.queryAllByRole("option");
    await expect(options.length).toBeGreaterThan(0);
  });
});

export const InvalidMultipleSelect = meta.story({
  name: "Invalid Multiple Select",
  render: () => {
    const anchor = useComboboxAnchor();

    return (
      <div className="w-full max-w-xs">
        <Combobox autoHighlight defaultValue={[languages[0]]} items={languages} multiple>
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) => (
                <React.Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput aria-invalid="true" aria-label="Languages" />
                </React.Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    );
  }
});

InvalidMultipleSelect.test("Chips field has the error border", async ({ canvas, canvasElement }) => {
  const chips = canvas.getByRole("combobox", { name: "Languages" }).closest('[data-slot="combobox-chips"]')!;
  const reference = canvasElement.appendChild(document.createElement("div"));
  reference.style.borderTopColor = "var(--error)";

  await waitFor(async () => {
    await expect(getComputedStyle(chips).borderTopColor).toBe(getComputedStyle(reference).borderTopColor);
  });
  reference.remove();
});

export const AutoHighlight = meta.story({
  name: "Auto Highlight",
  render: () => {
    return (
      <Combobox autoHighlight items={frameworks}>
        <ComboboxInput placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

AutoHighlight.test("opens dropdown and shows all options", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);
  await userEvent.click(input);
  await waitFor(async () => {
    const options = screen.queryAllByRole("option");
    await expect(options.length).toBe(frameworks.length);
  });
});

AutoHighlight.test("auto-highlights first matching item when typing", async ({ canvas, userEvent, step }) => {
  const input = canvas.getByPlaceholderText(/select a framework/i);

  await step("Open dropdown and type", async () => {
    await userEvent.click(input);
    await userEvent.type(input, "N");
  });

  await step("First matching option is highlighted", async () => {
    await waitFor(async () => {
      const highlighted = screen.queryAllByRole("option").find((opt) => opt.hasAttribute("data-highlighted"));
      await expect(highlighted).not.toBeUndefined();
    });
  });
});

export const EmptyState = meta.story({
  name: "Empty State",
  render: () => {
    const [search, setSearch] = React.useState("");
    const filtered = frameworks.filter((f) => f.toLowerCase().includes(search.toLowerCase()));

    return (
      <Combobox items={filtered}>
        <ComboboxInput onChange={(e) => setSearch(e.currentTarget.value)} placeholder="Search frameworks" />
        <ComboboxContent>
          <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

EmptyState.test("shows empty state message when search yields no results", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/search frameworks/i);
  await userEvent.type(input, "xyz");

  await waitFor(() => expect(screen.getByText(/no frameworks found/i)).toBeInTheDocument());
});

EmptyState.test("shows matching options when search has results", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/search frameworks/i);
  await userEvent.type(input, "Next");

  await waitFor(async () => {
    const options = screen.queryAllByRole("option");
    await expect(options).toHaveLength(1);
    await expect(options[0]).toHaveTextContent("Next.js");
  });
});

type Country = { continent: string; label: string; value: string };

const countries: Country[] = [
  { continent: "Europe", label: "Poland", value: "pl" },
  { continent: "Europe", label: "Portugal", value: "pt" },
  { continent: "Asia", label: "Japan", value: "jp" },
  { continent: "Americas", label: "Canada", value: "ca" },
  { continent: "Africa", label: "Kenya", value: "ke" }
];

export const CustomItems = meta.story({
  render: () => {
    return (
      <Combobox items={countries} itemToStringValue={(country: Country) => country.label}>
        <ComboboxInput placeholder="Select a country" />
        <ComboboxContent>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {(country: Country) => (
              <ComboboxItem key={country.value} value={country}>
                {country.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

CustomItems.test("Selecting an object item shows its label in the input", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText(/select a country/i);
  await userEvent.click(input);
  await userEvent.click(await screen.findByRole("option", { name: /japan/i }));
  await expect(input).toHaveValue("Japan");
});

export const CustomItemContent = meta.story({
  render: () => {
    return (
      <Combobox items={countries} itemToStringValue={(country: Country) => country.label}>
        <ComboboxInput placeholder="Select a country" />
        <ComboboxContent>
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {(country: Country) => (
              <ComboboxItem key={country.value} value={country}>
                <Item className="p-0" size="xs">
                  <ItemContent>
                    <ItemTitle className="whitespace-nowrap">{country.label}</ItemTitle>
                    <ItemDescription>
                      {country.continent} ({country.value})
                    </ItemDescription>
                  </ItemContent>
                </Item>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

CustomItemContent.test("Renders the custom content inside each item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByPlaceholderText(/select a country/i));
  const option = await screen.findByRole("option", { name: /poland/i });
  await expect(option).toHaveTextContent("Europe");
  await expect(option).toHaveAttribute("data-slot", "combobox-item");
});

export const Popup = meta.story({
  render: () => {
    return (
      <Combobox items={countries} itemToStringValue={(country: Country) => country.label}>
        <ComboboxTrigger
          aria-label="Select country"
          render={<Button className="w-56 justify-between font-normal" variant="outline" />}
        >
          <ComboboxValue placeholder="Select country" />
        </ComboboxTrigger>
        <ComboboxContent className="w-56">
          <ComboboxInput aria-label="Search countries" placeholder="Search countries" showTrigger={false} />
          <ComboboxEmpty>No countries found.</ComboboxEmpty>
          <ComboboxList>
            {(country: Country) => (
              <ComboboxItem key={country.value} value={country}>
                {country.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  }
});

Popup.test("Opens the list from the button and filters in the popup input", async ({ canvas, userEvent, step }) => {
  await step("Open from the trigger", async () => {
    await userEvent.click(canvas.getByRole("combobox"));
    await waitFor(async () => {
      await expect(await screen.findByPlaceholderText(/search countries/i)).toBeVisible();
    });
  });

  await step("Type to filter", async () => {
    await userEvent.type(screen.getByPlaceholderText(/search countries/i), "Pol");
    await waitFor(async () => {
      const options = screen.queryAllByRole("option");
      await expect(options).toHaveLength(1);
      await expect(options[0]).toHaveTextContent("Poland");
    });
  });
});

Popup.test("Selecting an item closes the popup and shows it on the button", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox"));
  await userEvent.click(await screen.findByRole("option", { name: /kenya/i }));

  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(0);
  });
  await expect(canvas.getByRole("combobox")).toHaveTextContent("Kenya");
});

Popup.test("Names the trigger and the popup input before and after selection", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("combobox", { name: "Select country" })).toBeVisible();

  await userEvent.click(canvas.getByRole("combobox", { name: "Select country" }));
  await waitFor(async () => {
    await expect(await screen.findByRole("combobox", { name: "Search countries" })).toBeVisible();
  });

  await userEvent.click(await screen.findByRole("option", { name: /kenya/i }));
  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(0);
  });
  await expect(canvas.getByRole("combobox", { name: "Select country" })).toHaveTextContent("Kenya");
});

const arabicFrameworks = ["نكست جي إس", "سفيلت كيت", "نكست", "ريميكس", "أسترو"] as const;

export const RTL = meta.story({
  render: () => {
    return (
      <div className="w-full max-w-xs" dir="rtl">
        <Combobox items={arabicFrameworks}>
          <ComboboxInput placeholder="اختر إطار عمل" />
          <ComboboxContent dir="rtl">
            <ComboboxEmpty>لا توجد عناصر.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    );
  }
});

RTL.test("Lays out right to left and lists the items", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText("اختر إطار عمل");
  await expect(input.closest("[dir=rtl]")).not.toBeNull();

  await userEvent.click(input);
  await waitFor(async () => {
    await expect(screen.queryAllByRole("option")).toHaveLength(arabicFrameworks.length);
  });
  await expect(screen.getAllByRole("option")[0].closest("[dir=rtl]")).not.toBeNull();
});
