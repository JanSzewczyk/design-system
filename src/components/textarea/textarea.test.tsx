import { render, screen } from "@testing-library/react";

import { Textarea, type TextareaProps } from "./index";

describe("Textarea aria-invalid", () => {
  test.each<{ expected: string; name: string; props: TextareaProps }>([
    { expected: "false", name: "is false by default", props: {} },
    { expected: "true", name: "follows invalid", props: { invalid: true } },
    {
      expected: "true",
      name: "still follows invalid when undefined is passed",
      props: { "aria-invalid": undefined, invalid: true }
    },
    {
      expected: "false",
      name: "keeps an explicit false over invalid",
      props: { "aria-invalid": false, invalid: true }
    },
    {
      expected: "spelling",
      name: "keeps an explicit token over invalid",
      props: { "aria-invalid": "spelling", invalid: true }
    }
  ])("$name", ({ expected, props }) => {
    render(<Textarea {...props} />);
    expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe(expected);
  });
});
