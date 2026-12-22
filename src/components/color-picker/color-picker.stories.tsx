import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { expect, fn, screen, waitFor } from "storybook/test";
import * as z from "zod";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { ColorSwatch } from "~/components/color-swatch";
import { Field, FieldError, FieldLabel } from "~/components/field";

import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger
} from "./index";

const meta = preview.meta({
  argTypes: {
    defaultFormat: { control: "inline-radio", options: ["hex", "rgb", "hsl", "hsb"] },
    defaultValue: { control: "text" },
    format: { control: false },
    open: { control: false },
    value: { control: false }
  },
  component: ColorPicker,
  subcomponents: {
    ColorPickerAlphaSlider,
    ColorPickerArea,
    ColorPickerContent,
    ColorPickerEyeDropper,
    ColorPickerFormatSelect,
    ColorPickerHueSlider,
    ColorPickerInput,
    ColorPickerSwatch,
    ColorPickerTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Color Picker"
});

export const Playground = meta.story({
  args: {
    defaultFormat: "hex",
    defaultValue: "#3b82f6",
    disabled: false,
    onFormatChange: fn(),
    onOpenChange: fn(),
    onValueChange: fn()
  },
  render(args) {
    return (
      <ColorPicker {...args}>
        <ColorPickerTrigger asChild>
          <Button aria-label="Pick a color" size="icon" variant="outline">
            <ColorPickerSwatch className="size-5" />
          </Button>
        </ColorPickerTrigger>
        <ColorPickerContent>
          <ColorPickerArea />
          <div className="flex items-center gap-2">
            <ColorPickerEyeDropper />
            <div className="flex flex-1 flex-col gap-2">
              <ColorPickerHueSlider />
              <ColorPickerAlphaSlider />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ColorPickerFormatSelect />
            <ColorPickerInput />
          </div>
        </ColorPickerContent>
      </ColorPicker>
    );
  }
});

Playground.test("Enter opens the picker, Escape closes it and returns focus", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Pick a color" });
  trigger.focus();
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  await expect(trigger).toHaveFocus();
});

Playground.test("Space opens the picker", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Pick a color" }).focus();
  await userEvent.keyboard(" ");
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
});

Playground.test(
  "Typing calls onValueChange once per valid color and updates the swatch",
  { args: { defaultOpen: true } },
  async ({ args, userEvent }) => {
    const input = await screen.findByRole("textbox", { name: "Hex color value" });
    await userEvent.clear(input);
    await userEvent.type(input, "#00ff00");
    await expect(input).toHaveValue("#00ff00");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("#00ff00");
    // "#00f" is a valid color on the way to "#00ff00".
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
    await expect(screen.getByRole("img", { hidden: true, name: "Current color: #00ff00" })).toBeInTheDocument();
  }
);

Playground.test(
  "An unfinished color returns to the current one on blur",
  { args: { defaultOpen: true } },
  async ({ args, userEvent }) => {
    const input = await screen.findByRole("textbox", { name: "Hex color value" });
    await userEvent.clear(input);
    await userEvent.type(input, "#12");
    await expect(input).toHaveValue("#12");
    await userEvent.tab();
    await expect(input).toHaveValue("#3b82f6");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  }
);

Playground.test(
  "Keeps the controlled value when the parent rejects a change",
  { args: { defaultOpen: true, value: "#ff0000" } },
  async ({ args, userEvent }) => {
    const input = await screen.findByRole("textbox", { name: "Hex color value" });
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.clear(input);
    await userEvent.paste("#00ff00");
    await expect(args.onValueChange).toHaveBeenCalledExactlyOnceWith("#00ff00");
    await userEvent.tab();
    await expect(input).toHaveValue("#ff0000");
  }
);

Playground.test(
  "Stays open when the parent ignores onOpenChange",
  { args: { open: true } },
  async ({ args, userEvent }) => {
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await expect(args.onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    await expect(screen.getByRole("dialog")).toBeVisible();
  }
);

Playground.test(
  "Keeps the controlled format when the parent ignores onFormatChange",
  { args: { defaultOpen: true, format: "rgb" } },
  async ({ args, userEvent }) => {
    await userEvent.click(await screen.findByRole("combobox", { name: "Color format" }));
    await expect(args.onFormatChange).not.toHaveBeenCalled();
    await userEvent.click(await screen.findByRole("option", { name: "HSL" }));
    await expect(args.onFormatChange).toHaveBeenCalledExactlyOnceWith("hsl");
    await expect(screen.getByRole("combobox", { hidden: true, name: "Color format" })).toHaveTextContent("RGB");
  }
);

const amber = "#f59e0b";

export const InlineColorPicker = meta.story({
  render() {
    const [color, setColor] = React.useState(amber);

    return (
      <ColorPicker defaultFormat="hex" inline onValueChange={setColor} value={color}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ColorPickerSwatch className="size-8" />
            <span className="text-sm font-medium">Selected Color</span>
          </div>
          <div className="flex flex-col gap-4 rounded border p-4">
            <ColorPickerArea />
            <div className="flex items-center gap-2">
              <ColorPickerEyeDropper />
              <div className="flex flex-1 flex-col gap-2">
                <ColorPickerHueSlider />
                <ColorPickerAlphaSlider />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ColorPickerFormatSelect />
              <ColorPickerInput />
            </div>
          </div>
        </div>
      </ColorPicker>
    );
  }
});

InlineColorPicker.test("Shows the initial color without a popover", async ({ canvas }) => {
  await expect(canvas.getByRole("img", { name: `Current color: ${amber}` })).toBeVisible();
  await expect(canvas.getByRole("textbox", { name: "Hex color value" })).toHaveValue(amber);
  await expect(canvas.getByRole("combobox", { name: "Color format" })).toHaveTextContent("HEX");
  await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
});

InlineColorPicker.test("Arrow keys, Home and End move the hue", async ({ canvas, userEvent }) => {
  const hue = canvas.getByRole("slider", { name: "Hue" });
  const start = Number(hue.getAttribute("aria-valuenow"));
  hue.focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(hue).toHaveAttribute("aria-valuenow", String(start + 1));
  await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
  await expect(hue).toHaveAttribute("aria-valuenow", String(start - 1));
  await userEvent.keyboard("{Home}");
  await expect(hue).toHaveAttribute("aria-valuenow", "0");
  await userEvent.keyboard("{End}");
  await expect(hue).toHaveAttribute("aria-valuenow", "360");
});

InlineColorPicker.test("Alpha changes stay although HEX leaves them out", async ({ canvas, userEvent }) => {
  const alpha = canvas.getByRole("slider", { name: "Alpha" });
  alpha.focus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect(alpha).toHaveAttribute("aria-valuenow", "99");
  await expect(canvas.getByRole("textbox", { name: "Alpha transparency percentage" })).toHaveValue("99");
  await expect(canvas.getByRole("textbox", { name: "Hex color value" })).toHaveValue(amber);
});

InlineColorPicker.test(
  "Clicking the area picks saturation and brightness",
  async ({ canvas, canvasElement, userEvent }) => {
    const area = canvasElement.querySelector("[data-slot=color-picker-area]") as HTMLElement;
    const { left, right, top } = area.getBoundingClientRect();
    await userEvent.pointer([
      { coords: { clientX: right, clientY: top }, keys: "[MouseLeft>]", target: area },
      { keys: "[/MouseLeft]", target: area }
    ]);
    await expect(canvas.getByRole("textbox", { name: "Hex color value" })).not.toHaveValue(amber);
    await userEvent.pointer([
      { coords: { clientX: left, clientY: top }, keys: "[MouseLeft>]", target: area },
      { keys: "[/MouseLeft]", target: area }
    ]);
    await expect(canvas.getByRole("textbox", { name: "Hex color value" })).toHaveValue("#ffffff");
  }
);

InlineColorPicker.test("Choosing a format switches the fields", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox", { name: "Color format" }));
  await userEvent.click(await screen.findByRole("option", { name: "RGB" }));
  await expect(await canvas.findByRole("textbox", { name: "Red color component (0-255)" })).toHaveValue("245");
  await expect(canvas.queryByRole("textbox", { name: "Hex color value" })).not.toBeInTheDocument();
});

const black = "#000000";
const brandColor = "#3b82f6";
const presetColors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899", "#64748b"];

export const ControlledState = meta.story({
  args: {
    onOpenChange: fn(),
    onValueChange: fn()
  },
  render(args) {
    const [color, setColor] = React.useState(brandColor);
    const [isOpen, setIsOpen] = React.useState(false);

    const onReset = React.useCallback(() => {
      setColor(black);
      setIsOpen(false);
    }, []);

    const onPresetSelect = React.useCallback((presetColor: string) => {
      setColor(presetColor);
    }, []);

    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ColorPicker
            defaultFormat="hex"
            onOpenChange={(open) => {
              setIsOpen(open);
              args.onOpenChange?.(open);
            }}
            onValueChange={(value) => {
              setColor(value);
              args.onValueChange?.(value);
            }}
            open={isOpen}
            value={color}
          >
            <ColorPickerTrigger asChild>
              <Button className="flex items-center gap-2" variant="outline">
                <ColorPickerSwatch className="size-4" />
                Pick Color
              </Button>
            </ColorPickerTrigger>
            <ColorPickerContent>
              <ColorPickerArea />
              <div className="flex items-center gap-2">
                <ColorPickerEyeDropper />
                <div className="flex flex-1 flex-col gap-2">
                  <ColorPickerHueSlider />
                  <ColorPickerAlphaSlider />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ColorPickerFormatSelect />
                <ColorPickerInput />
              </div>
            </ColorPickerContent>
          </ColorPicker>

          <Button onClick={onReset} variant="outline">
            Reset
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-medium">Preset Colors</h4>
          <div className="flex flex-wrap gap-2">
            {presetColors.map((presetColor) => (
              <Button
                aria-label={`Select color ${presetColor}`}
                key={presetColor}
                onClick={() => onPresetSelect(presetColor)}
                size="icon"
                variant="ghost"
              >
                <ColorSwatch color={presetColor} size="sm" />
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <div>
            <span className="font-medium">Current color:</span>
            <code className="font-code ml-2">{color}</code>
          </div>
          <div>
            <span className="font-medium">Picker state:</span>
            <span className="ml-2">{isOpen ? "Open" : "Closed"}</span>
          </div>
        </div>
      </div>
    );
  }
});

ControlledState.test("Follows the value prop without calling onValueChange", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Select color #22c55e" }));
  await expect(canvas.getByRole("img", { name: "Current color: #22c55e" })).toBeVisible();
  await expect(args.onValueChange).not.toHaveBeenCalled();
});

ControlledState.test("Opening the picker updates the parent's state", async ({ args, canvas, userEvent }) => {
  await expect(canvas.getByText("Closed")).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: /pick color/i }));
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
  await expect(canvas.getByText("Open")).toBeVisible();
  await expect(args.onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});

const formSchema = z.object({
  accentColor: z
    .string()
    .min(1, "Accent color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color"),
  primaryColor: z
    .string()
    .min(1, "Primary color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color"),
  secondaryColor: z
    .string()
    .min(1, "Secondary color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color")
});

type FormValues = z.infer<typeof formSchema>;

const themeColors: FormValues = {
  accentColor: "#f59e0b",
  primaryColor: "#3b82f6",
  secondaryColor: "#10b981"
};

const themeFields = [
  { label: "Primary Color", name: "primaryColor" },
  { label: "Secondary Color", name: "secondaryColor" },
  { label: "Accent Color", name: "accentColor" }
] as const;

export const WithForm = meta.story({
  render() {
    const form = useForm<FormValues>({
      defaultValues: themeColors,
      resolver: zodResolver(formSchema)
    });

    const onSubmit = React.useCallback((input: FormValues) => {
      toast.success(
        <div className="space-y-2">
          <div className="font-medium">Theme Colors Updated!</div>
          <pre className="w-full text-xs">{JSON.stringify(input, null, 2)}</pre>
        </div>
      );
    }, []);

    const onReset = React.useCallback(() => {
      form.reset();
    }, [form]);

    return (
      <form
        className="flex w-full max-w-md flex-col gap-4 rounded border p-6 shadow-sm"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Theme Colors</h3>
          <p className="text-muted-foreground text-sm">Configure your application's color scheme</p>
        </div>
        {themeFields.map(({ label, name }) => (
          <Controller
            control={form.control}
            key={name}
            name={name}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                <ColorPicker defaultFormat="hex" onValueChange={field.onChange} value={field.value}>
                  <div className="flex items-center gap-3">
                    <ColorPickerTrigger asChild>
                      <Button className="flex items-center gap-2 px-3" id={name} variant="outline">
                        <ColorPickerSwatch className="size-4" />
                        {field.value}
                      </Button>
                    </ColorPickerTrigger>
                  </div>
                  <ColorPickerContent>
                    <ColorPickerArea />
                    <div className="flex items-center gap-2">
                      <ColorPickerEyeDropper />
                      <div className="flex flex-1 flex-col gap-2">
                        <ColorPickerHueSlider />
                        <ColorPickerAlphaSlider />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ColorPickerFormatSelect />
                      <ColorPickerInput />
                    </div>
                  </ColorPickerContent>
                </ColorPicker>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        ))}
        <div className="flex justify-end gap-2">
          <Button onClick={onReset} type="button" variant="outline">
            Reset
          </Button>
          <Button type="submit">Save Theme</Button>
        </div>
      </form>
    );
  }
});

WithForm.test("Submits the picked color and resets it", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Primary Color" });
  await userEvent.click(trigger);
  const input = await screen.findByRole("textbox", { name: "Hex color value" });
  await userEvent.clear(input);
  await userEvent.paste("#112233");
  await userEvent.keyboard("{Escape}");
  await expect(trigger).toHaveTextContent("#112233");
  await userEvent.click(canvas.getByRole("button", { name: "Save Theme" }));
  await waitFor(() => expect(screen.getByText(/"primaryColor": "#112233"/)).toBeVisible());
  await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
  await expect(trigger).toHaveTextContent(themeColors.primaryColor);
});

WithForm.test("Enter in the popover does not submit the form", async ({ canvas, canvasElement, userEvent }) => {
  const onSubmit = fn();
  canvasElement.querySelector("form")?.addEventListener("submit", onSubmit);
  await userEvent.click(canvas.getByRole("button", { name: "Primary Color" }));
  await userEvent.type(await screen.findByRole("textbox", { name: "Hex color value" }), "{Enter}");
  await expect(onSubmit).not.toHaveBeenCalled();
  await userEvent.keyboard("{Escape}");
  await userEvent.click(canvas.getByRole("button", { name: "Save Theme" }));
  await expect(onSubmit).toHaveBeenCalledOnce();
});

WithForm.test("Shows an error when the value is not HEX", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Accent Color" }));
  await userEvent.click(await screen.findByRole("combobox", { name: "Color format" }));
  await userEvent.click(await screen.findByRole("option", { name: "RGB" }));
  const red = await screen.findByRole("textbox", { name: "Red color component (0-255)" });
  await userEvent.clear(red);
  await userEvent.paste("10");
  await userEvent.keyboard("{Escape}");
  await userEvent.click(canvas.getByRole("button", { name: "Save Theme" }));
  await expect(await canvas.findByText("Must be a valid hex color")).toBeVisible();
});

const formats = ["hex", "rgb", "hsl", "hsb"] as const;

export const Formats = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-3">
        {formats.map((format) => (
          <ColorPicker defaultFormat={format} defaultValue={brandColor} inline key={format}>
            <div className="flex items-center gap-2">
              <ColorPickerFormatSelect aria-label={`Color format, ${format}`} />
              <ColorPickerInput />
            </div>
          </ColorPicker>
        ))}
      </div>
    );
  }
});

Formats.test("Shows the same color in each format", async ({ canvas }) => {
  const values = canvas.getAllByRole("textbox").map((input) => (input as HTMLInputElement).value);
  await expect(values).toEqual([
    ...["#3b82f6", "100"],
    ...["59", "130", "246", "100"],
    ...["217", "91", "60", "100"],
    ...["217", "76", "96", "100"]
  ]);
});

Formats.test("Changing the HSB hue keeps saturation and brightness", async ({ canvas, userEvent }) => {
  const hue = canvas.getAllByRole("textbox", { name: "Hue degree (0-360)" })[1];
  await userEvent.clear(hue);
  await userEvent.paste("120");
  await userEvent.tab();
  await expect(hue).toHaveValue("120");
  await expect(canvas.getAllByRole("textbox", { name: "Saturation percentage (0-100)" })[1]).toHaveValue("76");
  await expect(canvas.getByRole("textbox", { name: "Brightness percentage (0-100)" })).toHaveValue("96");
});

Formats.test("Ignores a channel outside its range", async ({ canvas, userEvent }) => {
  const red = canvas.getByRole("textbox", { name: "Red color component (0-255)" });
  await userEvent.clear(red);
  await userEvent.paste("300");
  await userEvent.tab();
  await expect(red).toHaveValue("59");
});

export const WithoutAlpha = meta.story({
  render() {
    return (
      <ColorPicker className="flex w-full max-w-xs flex-col gap-4" defaultValue={brandColor} inline>
        <ColorPickerArea />
        <ColorPickerHueSlider />
        <div className="flex items-center gap-2">
          <ColorPickerFormatSelect />
          <ColorPickerInput withoutAlpha />
        </div>
      </ColorPicker>
    );
  }
});

WithoutAlpha.test("Has no alpha field or slider", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox", { name: "Hex color value" })).toHaveValue(brandColor);
  await expect(canvas.queryByRole("textbox", { name: /alpha/i })).not.toBeInTheDocument();
  await expect(canvas.queryByRole("slider", { name: "Alpha" })).not.toBeInTheDocument();
});

export const Disabled = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-4">
        <ColorPicker defaultValue={brandColor} disabled>
          <ColorPickerTrigger asChild>
            <Button className="flex items-center gap-2" variant="outline">
              <ColorPickerSwatch className="size-4" />
              Pick Color
            </Button>
          </ColorPickerTrigger>
        </ColorPicker>
        <ColorPicker className="flex flex-col gap-4" defaultValue={brandColor} disabled inline>
          <ColorPickerArea />
          <ColorPickerHueSlider />
          <ColorPickerAlphaSlider />
          <div className="flex items-center gap-2">
            <ColorPickerFormatSelect />
            <ColorPickerInput />
          </div>
        </ColorPicker>
      </div>
    );
  }
});

Disabled.test("Disables every part", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: /pick color/i })).toBeDisabled();
  await expect(canvas.getByRole("combobox", { name: "Color format" })).toBeDisabled();
  await expect(canvas.getByRole("textbox", { name: "Hex color value" })).toBeDisabled();
  await expect(canvas.getByRole("slider", { name: "Hue" })).toHaveAttribute("data-disabled");
  await expect(canvas.getByRole("slider", { name: "Alpha" })).toHaveAttribute("data-disabled");
});
