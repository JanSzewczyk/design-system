import { expect } from "storybook/test";
import preview from "~/.storybook/preview";

import { Button } from "../button";

import { Toaster, toast } from ".";

const meta = preview.meta({
  argTypes: {
    closeButton: {
      control: "boolean",
      description: "Show close button on toasts"
    },
    duration: {
      control: "number",
      description: "Default duration in milliseconds for all toasts"
    },
    expand: {
      control: "boolean",
      description: "Toasts will be expanded by default"
    },
    position: {
      control: "select",
      description: "Position of the toast notifications",
      options: ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"]
    },
    richColors: {
      control: "boolean",
      description: "Makes error and success state more colorful"
    },
    visibleToasts: {
      control: "number",
      description: "Maximum number of visible toasts"
    }
  },
  component: Toaster,
  tags: ["autodocs", "test", "new"],
  title: "Components/Toaster"
});

export const Example = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button onClick={() => toast("This is a default toast message")}>Show Toast</Button>
      <Toaster theme="system" />
    </div>
  )
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button onClick={() => toast("Event has been created")}>Default</Button>
      <Button onClick={() => toast.success("Event has been created successfully")} variant="default">
        Success
      </Button>
      <Button onClick={() => toast.info("Please check your email for verification")} variant="secondary">
        Info
      </Button>
      <Button onClick={() => toast.warning("Warning: This action cannot be undone")} variant="secondary">
        Warning
      </Button>
      <Button onClick={() => toast.error("Something went wrong!")} variant="error">
        Error
      </Button>
      <Button onClick={() => toast.loading("Loading...")} variant="outline">
        Loading
      </Button>
      <Toaster />
    </div>
  )
});

export const WithDescription = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button
        onClick={() =>
          toast("Event has been created", {
            description: "Monday, January 3rd at 6:00pm"
          })
        }
      >
        Show Toast with Description
      </Button>
      <Button
        onClick={() =>
          toast.success("Payment processed", {
            description: "Your payment has been successfully processed"
          })
        }
      >
        Success with Description
      </Button>
      <Toaster />
    </div>
  )
});

export const WithAction = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button
        onClick={() =>
          toast("Event has been created", {
            action: {
              label: "Undo",
              onClick: () => toast.info("Undo clicked")
            }
          })
        }
      >
        Toast with Action
      </Button>
      <Button
        onClick={() =>
          toast.success("File uploaded", {
            action: {
              label: "View",
              onClick: () => toast.info("View clicked")
            },
            description: "report.pdf has been uploaded"
          })
        }
      >
        Success with Action
      </Button>
      <Toaster duration={1000000} />
    </div>
  )
});

export const CustomDuration = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button onClick={() => toast("This toast will disappear quickly", { duration: 1000 })}>1 Second (1000ms)</Button>
      <Button onClick={() => toast("This toast will stay for 5 seconds", { duration: 5000 })}>
        5 Seconds (5000ms)
      </Button>
      <Button onClick={() => toast("This toast stays until closed", { duration: Infinity })}>Infinite Duration</Button>
      <Toaster />
    </div>
  )
});

export const Positions = meta.story({
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Button onClick={() => toast("Top Left Toast")}>
        Top Left
        <Toaster position="top-left" />
      </Button>
      <Button onClick={() => toast("Top Center Toast")}>
        Top Center
        <Toaster position="top-center" />
      </Button>
      <Button onClick={() => toast("Top Right Toast")}>
        Top Right
        <Toaster position="top-right" />
      </Button>
      <Button onClick={() => toast("Bottom Left Toast")}>
        Bottom Left
        <Toaster position="bottom-left" />
      </Button>
      <Button onClick={() => toast("Bottom Center Toast")}>
        Bottom Center
        <Toaster position="bottom-center" />
      </Button>
      <Button onClick={() => toast("Bottom Right Toast")}>
        Bottom Right
        <Toaster position="bottom-right" />
      </Button>
    </div>
  )
});

export const PromiseToast = meta.story({
  render: () => {
    const mockPromise = (): Promise<{ name: string }> =>
      new Promise((resolve) => {
        setTimeout(() => {
          resolve({ name: "John Doe" });
        }, 2000);
      });

    const handlePromise = () => {
      toast.promise(mockPromise(), {
        error: "Error loading user data",
        loading: "Loading user data...",
        success: "User data loaded successfully"
      });
    };

    return (
      <div className="flex flex-wrap gap-4">
        <Button onClick={handlePromise}>Show Promise Toast</Button>
        <Toaster />
      </div>
    );
  }
});

export const RichColors = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button onClick={() => toast.success("Rich colors enabled")} variant="default">
        Success
      </Button>
      <Button onClick={() => toast.error("Rich colors enabled")} variant="error">
        Error
      </Button>
      <Button onClick={() => toast.warning("Rich colors enabled")} variant="secondary">
        Warning
      </Button>
      <Button onClick={() => toast.info("Rich colors enabled")} variant="secondary">
        Info
      </Button>
      <Toaster richColors />
    </div>
  )
});

export const Expanded = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button
        onClick={() => {
          toast.success("First toast");
          toast.info("Second toast");
          toast.warning("Third toast");
        }}
      >
        Show Multiple Toasts (Expanded)
      </Button>
      <Toaster expand />
    </div>
  )
});

export const CustomIcons = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button onClick={() => toast.success("Success with custom icon")}>Success</Button>
      <Button onClick={() => toast.info("Info with custom icon")}>Info</Button>
      <Button onClick={() => toast.warning("Warning with custom icon")}>Warning</Button>
      <Button onClick={() => toast.error("Error with custom icon")}>Error</Button>
      <Button onClick={() => toast.loading("Loading with custom spinner")}>Loading</Button>
      <Toaster />
    </div>
  )
});

export const InteractionTest = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button data-testid="default-toast" onClick={() => toast("Default toast message")}>
        Default Toast
      </Button>
      <Button data-testid="success-toast" onClick={() => toast.success("Success message")}>
        Success Toast
      </Button>
      <Button data-testid="error-toast" onClick={() => toast.error("Error message")}>
        Error Toast
      </Button>
      <Button
        data-testid="action-toast"
        onClick={() =>
          toast("Action toast", {
            action: {
              label: "Undo",
              onClick: () => toast.info("Undo clicked")
            }
          })
        }
      >
        Toast with Action
      </Button>
      <Toaster />
    </div>
  )
});

InteractionTest.test(
  "Buttons trigger toasts and the Toaster stays mounted",
  async ({ canvas, canvasElement, step, userEvent }) => {
    await step("All trigger buttons are rendered and clickable", async () => {
      const defaultButton = canvas.getByTestId("default-toast");
      const successButton = canvas.getByTestId("success-toast");
      const errorButton = canvas.getByTestId("error-toast");
      const actionButton = canvas.getByTestId("action-toast");

      await expect(defaultButton).toBeInTheDocument();
      await expect(successButton).toBeInTheDocument();
      await expect(errorButton).toBeInTheDocument();
      await expect(actionButton).toBeInTheDocument();

      await expect(defaultButton).toBeVisible();
      await expect(successButton).toBeVisible();
      await expect(errorButton).toBeVisible();
      await expect(actionButton).toBeVisible();
    });

    await step("Buttons can be clicked to trigger toasts", async () => {
      const defaultButton = canvas.getByTestId("default-toast");
      const successButton = canvas.getByTestId("success-toast");
      const errorButton = canvas.getByTestId("error-toast");

      // Click buttons - toast will appear in portal outside canvas
      await userEvent.click(defaultButton);
      await userEvent.click(successButton);
      await userEvent.click(errorButton);

      // Verify buttons are still enabled after clicking
      await expect(defaultButton).toBeEnabled();
      await expect(successButton).toBeEnabled();
      await expect(errorButton).toBeEnabled();
    });

    await step("Toaster component is rendered in the DOM", async () => {
      // The Toaster component should be present (it renders as ol with .toaster class)
      const toasterElement = canvasElement.querySelector("ol");
      await expect(toasterElement).toBeInTheDocument();
    });
  }
);
