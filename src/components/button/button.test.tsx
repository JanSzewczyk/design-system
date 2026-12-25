import { render, screen } from "@testing-library/react";

import { Button, type ButtonProps } from "./index";

describe("Button disabled asChild link", () => {
  test.each<{ ariaDisabled: string; name: string; props: ButtonProps; tabIndex: string }>([
    { ariaDisabled: "true", name: "is marked disabled and leaves the tab order", props: {}, tabIndex: "-1" },
    {
      ariaDisabled: "true",
      name: "stays disabled when undefined is passed",
      props: { "aria-disabled": undefined, tabIndex: undefined },
      tabIndex: "-1"
    },
    {
      ariaDisabled: "false",
      name: "keeps explicit values",
      props: { "aria-disabled": false, tabIndex: 0 },
      tabIndex: "0"
    }
  ])("$name", ({ ariaDisabled, props, tabIndex }) => {
    render(
      <Button {...props} asChild disabled>
        <a href="#report">Report</a>
      </Button>
    );
    const link = screen.getByRole("link");
    expect(link.getAttribute("aria-disabled")).toBe(ariaDisabled);
    expect(link.getAttribute("tabindex")).toBe(tabIndex);
  });
});
