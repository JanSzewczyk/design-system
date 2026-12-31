import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { ColorPicker, ColorPickerInput } from "./index";

function ControlledPicker({ initialValue, accept = true }: { initialValue: string; accept?: boolean }) {
  const [value, setValue] = React.useState(initialValue);
  return (
    <form data-testid="form">
      <ColorPicker inline name="color" onValueChange={accept ? setValue : undefined} value={value}>
        <ColorPickerInput />
      </ColorPicker>
      <output>{value}</output>
      <button onClick={() => setValue("rgb(256, 0, 0)")} type="button">
        Out of range
      </button>
      <button onClick={() => setValue("rgba(59, 130, 246, 0.2)")} type="button">
        Explicit alpha
      </button>
    </form>
  );
}

function getAlpha() {
  return screen.getByLabelText<HTMLInputElement>("Alpha transparency percentage");
}

describe("ColorPicker with a controlled value", () => {
  test.each(["rgba(255, 0, 0, 0.5)", "rgba(59, 130, 246, 0.5)"])(
    "keeps the first alpha edit of %s when the parent echoes HEX",
    (initialValue) => {
      render(<ControlledPicker initialValue={initialValue} />);
      expect(getAlpha().value).toBe("50");

      fireEvent.change(getAlpha(), { target: { value: "51" } });
      fireEvent.blur(getAlpha());

      expect(screen.getByRole("status").textContent).toMatch(/^#/);
      expect(getAlpha().value).toBe("51");
    }
  );

  test("drops the alpha edit when the parent rejects it", () => {
    render(<ControlledPicker accept={false} initialValue="rgba(59, 130, 246, 0.5)" />);

    fireEvent.change(getAlpha(), { target: { value: "51" } });
    fireEvent.blur(getAlpha());

    expect(getAlpha().value).toBe("50");
  });

  test("uses the alpha the parent sets explicitly after an edit", () => {
    render(<ControlledPicker accept={false} initialValue="rgba(59, 130, 246, 0.5)" />);

    fireEvent.change(getAlpha(), { target: { value: "51" } });
    fireEvent.blur(getAlpha());
    fireEvent.click(screen.getByRole("button", { name: "Explicit alpha" }));

    expect(getAlpha().value).toBe("20");
  });

  test("submits a valid HEX for an out-of-range value", () => {
    render(<ControlledPicker initialValue="#3b82f6" />);

    fireEvent.click(screen.getByRole("button", { name: "Out of range" }));

    expect(new FormData(screen.getByTestId<HTMLFormElement>("form")).get("color")).toBe("#ff0000");
  });
});
