import * as React from "react";

import { toast } from "sonner";
import { expect, fn, screen, waitFor } from "storybook/test";

import preview from "~/.storybook/preview";
import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "~/components";

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  type QuestionnaireItemStatus,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  type QuestionnaireProps,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle
} from ".";

const planItems = [
  {
    choices: [{ value: "tool-calls" }, { value: "approvals" }, { value: "handoffs" }],
    name: "direction",
    required: true
  },
  {
    choices: [{ value: "progress" }, { value: "decisions" }, { value: "risks" }, { value: "next-step" }],
    name: "signals"
  },
  { choices: [{ value: "now" }, { value: "next-cycle" }, { value: "backlog" }], name: "timing", required: true }
] as const;

const meta = preview.meta({
  args: { onSubmit: fn() },
  argTypes: {
    shortcuts: { control: "inline-radio", options: ["letters", "numbers"] }
  },
  component: Questionnaire,
  subcomponents: {
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoiceDescription,
    QuestionnaireChoices,
    QuestionnaireDescription,
    QuestionnaireError,
    QuestionnaireInput,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle
  },
  tags: ["new", "!autodocs"],
  title: "Components/Questionnaire"
});

export const Playground = meta.story({
  args: { className: "mx-auto max-w-md", defaultItem: "direction", items: planItems, shortcuts: "letters" },
  render({ onSubmit, ...args }) {
    return (
      <Questionnaire
        {...args}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit?.(event);

          const formData = new FormData(event.currentTarget);
          toast("Agent plan saved", {
            description: `Direction: ${formData.get("direction") ?? "None"} · Progress signals: ${formData.getAll("signals").join(", ") || "None"} · Timing: ${formData.get("timing") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="direction" required>
          <QuestionnaireTitle>What should the agent build next?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose a direction or describe another task.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tool-calls">
              <span className="font-medium">Tool call timeline</span>
              <QuestionnaireChoiceDescription>
                Show what the agent ran and what came back.
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="approvals">
              <span className="font-medium">Approval checkpoints</span>
              <QuestionnaireChoiceDescription>
                Ask before sensitive or destructive actions.
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="handoffs">
              <span className="font-medium">Sub-agent handoffs</span>
              <QuestionnaireChoiceDescription>
                Make delegated work and results easier to follow.
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireInput aria-label="Another agent feature" placeholder="Describe another feature…" />
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem multiple name="signals">
          <QuestionnaireTitle>What should every progress update include?</QuestionnaireTitle>
          <QuestionnaireDescription>Select all that apply, or skip this question.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="progress">Progress</QuestionnaireChoice>
            <QuestionnaireChoice value="decisions">Decisions</QuestionnaireChoice>
            <QuestionnaireChoice value="risks">Risks</QuestionnaireChoice>
            <QuestionnaireChoice value="next-step">Next step</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="timing" required>
          <QuestionnaireTitle>When should work begin?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose when the agent should begin the work.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="now">Start now</QuestionnaireChoice>
            <QuestionnaireChoice value="next-cycle">Next development cycle</QuestionnaireChoice>
            <QuestionnaireChoice value="backlog">Add it to the backlog</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Save plan</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

Playground.test("Shows the first question with its progress", async ({ canvas, canvasElement }) => {
  await expect(canvas.getByRole("progressbar", { name: "Questionnaire progress" })).toHaveTextContent(
    "Question 1 of 3"
  );
  await expect(canvas.getByRole("group", { name: "What should the agent build next?" })).toBeVisible();
  await expect(canvas.queryByRole("group", { name: "When should work begin?" })).not.toBeInTheDocument();
  await expect(canvas.queryByRole("button", { name: "Previous" })).not.toBeInTheDocument();
  await expect(canvas.queryByRole("button", { name: "Skip" })).not.toBeInTheDocument();
  await expect(canvasElement.querySelector('[data-slot="questionnaire"]')).toBeInTheDocument();
});

Playground.test("Next without an answer shows the error of a required question", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));

  await expect(canvas.getByRole("alert")).toHaveTextContent("Choose an answer to continue.");
  await expect(canvas.getByRole("group", { name: "What should the agent build next?" })).toHaveAttribute(
    "aria-invalid",
    "true"
  );
});

Playground.test("Submits every answer after the last question", async ({ canvas, userEvent, args }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /approval checkpoints/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await userEvent.click(canvas.getByRole("checkbox", { name: /risks/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await userEvent.click(canvas.getByRole("radio", { name: /start now/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Save plan" }));

  await expect(args.onSubmit).toHaveBeenCalledOnce();
  await expect(
    await screen.findByText("Direction: approvals · Progress signals: risks · Timing: now")
  ).toBeInTheDocument();
});

Playground.test("Previous returns to the earlier question and keeps its answer", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /approval checkpoints/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await userEvent.click(canvas.getByRole("button", { name: "Previous" }));

  await expect(canvas.getByRole("radio", { name: /approval checkpoints/i })).toBeChecked();
});

Playground.test("A shortcut letter selects its choice and Enter continues", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /tool call timeline/i }));
  await userEvent.keyboard("b");
  await expect(canvas.getByRole("radio", { name: /approval checkpoints/i })).toBeChecked();

  await userEvent.keyboard("{Enter}");
  await expect(canvas.getByRole("group", { name: "What should every progress update include?" })).toBeVisible();
});

Playground.test("Arrow keys move between answers and questions", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /tool call timeline/i }));
  await userEvent.keyboard("{ArrowDown}");
  await expect(canvas.getByRole("radio", { name: /approval checkpoints/i })).toHaveFocus();
  await expect(canvas.getByRole("radio", { name: /approval checkpoints/i })).toBeChecked();

  await userEvent.keyboard("{ArrowUp}");
  await expect(canvas.getByRole("radio", { name: /tool call timeline/i })).toHaveFocus();

  await userEvent.keyboard("{Control>}{Enter}{/Control}");
  const signals = canvas.getByRole("group", { name: "What should every progress update include?" });
  await waitFor(() => expect(signals).toHaveFocus());

  await userEvent.keyboard("{ArrowLeft}");
  const direction = canvas.getByRole("group", { name: "What should the agent build next?" });
  await waitFor(() => expect(direction).toHaveFocus());

  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(signals).toHaveFocus());
});

export const MultipleSelection = meta.story({
  render() {
    return (
      <Questionnaire
        className="mx-auto max-w-md"
        items={[
          {
            choices: [{ value: "source" }, { value: "tests" }, { value: "docs" }, { value: "history" }],
            name: "context",
            required: true
          }
        ]}
        onSubmit={(event) => {
          event.preventDefault();
          const context = new FormData(event.currentTarget).getAll("context");
          toast("Context selected", { description: `Context: ${context.join(", ") || "None"}` });
        }}
        shortcuts="letters"
      >
        <QuestionnaireItem multiple name="context" required>
          <QuestionnaireTitle>What context should the agent inspect?</QuestionnaireTitle>
          <QuestionnaireDescription>Select every source that may affect the implementation.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="source">Relevant source files</QuestionnaireChoice>
            <QuestionnaireChoice value="tests">Existing tests</QuestionnaireChoice>
            <QuestionnaireChoice value="docs">Architecture documentation</QuestionnaireChoice>
            <QuestionnaireChoice value="history">Recent commit history</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnaireSubmit>Share context</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

MultipleSelection.test("Submits every checked answer, toggled with Space", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("checkbox", { name: /relevant source files/i }));
  await userEvent.click(canvas.getByRole("checkbox", { name: /existing tests/i }));
  await userEvent.keyboard(" ");
  await expect(canvas.getByRole("checkbox", { name: /existing tests/i })).not.toBeChecked();
  await userEvent.keyboard(" ");
  await userEvent.click(canvas.getByRole("button", { name: "Share context" }));

  await expect(await screen.findByText("Context: source, tests")).toBeInTheDocument();
});

export const FreeformAnswer = meta.story({
  render() {
    return (
      <Questionnaire
        className="mx-auto max-w-md"
        items={[
          {
            choices: [{ value: "incremental" }, { value: "module" }, { value: "rewrite" }],
            name: "approach",
            required: true
          }
        ]}
        onSubmit={(event) => {
          event.preventDefault();
          const approach = new FormData(event.currentTarget).get("approach");
          toast("Approach selected", { description: `Approach: ${approach ?? "None"}` });
        }}
        shortcuts="letters"
      >
        <QuestionnaireItem name="approach" required>
          <QuestionnaireTitle>How should the agent approach this refactor?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose a strategy or write a more specific instruction.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="incremental">Make the smallest safe change</QuestionnaireChoice>
            <QuestionnaireChoice value="module">Refactor one module at a time</QuestionnaireChoice>
            <QuestionnaireChoice value="rewrite">Replace the implementation completely</QuestionnaireChoice>
            <QuestionnaireInput aria-label="Another refactoring approach" placeholder="Describe another approach…" />
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnaireSubmit>Use this approach</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

FreeformAnswer.test("Typed text replaces the fixed answer and ignores shortcuts", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /smallest safe change/i }));
  await userEvent.type(canvas.getByRole("textbox", { name: "Another refactoring approach" }), "abc first");

  await expect(canvas.queryByRole("radio", { checked: true })).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("button", { name: "Use this approach" }));
  await expect(await screen.findByText("Approach: abc first")).toBeInTheDocument();
});

export const ExplicitSkip = meta.story({
  render: function ExplicitSkipRender() {
    const [constraintStatus, setConstraintStatus] = React.useState<QuestionnaireItemStatus>("unanswered");

    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="task"
        items={[{ name: "task", required: true }, { name: "constraints" }, { name: "review", required: true }]}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const constraints =
            constraintStatus === "skipped" ? "Skipped" : (formData.get("constraints")?.toString() ?? "None");
          toast("Agent brief submitted", {
            description: `Task: ${formData.get("task") ?? "None"} · Constraints: ${constraints} · Review: ${formData.get("review") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="task" required>
          <QuestionnaireTitle>What kind of change is this?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose the category that best describes the work.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="feature">New feature</QuestionnaireChoice>
            <QuestionnaireChoice value="fix">Bug fix</QuestionnaireChoice>
            <QuestionnaireChoice value="refactor">Refactor</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="constraints" onStatusChange={setConstraintStatus}>
          <QuestionnaireTitle>Are there any implementation constraints?</QuestionnaireTitle>
          <QuestionnaireDescription>Answer if needed, or intentionally skip this question.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="no-dependencies">Do not add dependencies</QuestionnaireChoice>
            <QuestionnaireChoice value="no-migrations">Do not change the database</QuestionnaireChoice>
            <QuestionnaireChoice value="preserve-api">Preserve the public API</QuestionnaireChoice>
            <QuestionnaireInput
              aria-label="Another implementation constraint"
              placeholder="Describe another constraint…"
            />
          </QuestionnaireChoices>
        </QuestionnaireItem>

        <QuestionnaireItem name="review" required>
          <QuestionnaireTitle>How should the work be reviewed?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Choose the checks the agent should complete before handoff.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tests">Run the test suite</QuestionnaireChoice>
            <QuestionnaireChoice value="diff">Review the final diff</QuestionnaireChoice>
            <QuestionnaireChoice value="both">Tests and diff review</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Submit brief</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

ExplicitSkip.test("Skip is offered only on the optional question", async ({ canvas, userEvent }) => {
  await expect(canvas.queryByRole("button", { name: "Skip" })).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("radio", { name: /bug fix/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await expect(canvas.getByRole("button", { name: "Skip" })).toBeVisible();
});

ExplicitSkip.test("A skipped question is left out of the answers", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /bug fix/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await userEvent.click(canvas.getByRole("button", { name: "Skip" }));
  await userEvent.click(canvas.getByRole("radio", { name: /run the test suite/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Submit brief" }));

  await expect(await screen.findByText("Task: fix · Constraints: Skipped · Review: tests")).toBeInTheDocument();
});

export const Shortcuts = meta.story({
  render: function ShortcutsRender() {
    const [shortcuts, setShortcuts] = React.useState<QuestionnaireProps["shortcuts"]>("letters");

    return (
      <div className="mx-auto flex w-full max-w-md flex-col gap-4">
        <select
          aria-label="Shortcut style"
          className="border-input bg-background self-end rounded border px-2 py-1 text-sm"
          onChange={(event) => {
            const value = event.target.value;
            setShortcuts(value === "letters" || value === "numbers" ? value : undefined);
          }}
          value={shortcuts ?? "none"}
        >
          <option value="none">No shortcuts</option>
          <option value="letters">Letters</option>
          <option value="numbers">Numbers</option>
        </select>

        <Questionnaire
          items={[
            { choices: [{ value: "inspect" }, { value: "tests" }, { value: "patch" }], name: "action", required: true }
          ]}
          onSubmit={(event) => {
            event.preventDefault();
            const action = new FormData(event.currentTarget).get("action");
            toast("Next action selected", {
              description: `Action: ${action ?? "None"} · Shortcuts: ${shortcuts ?? "none"}`
            });
          }}
          shortcuts={shortcuts}
        >
          <QuestionnaireItem name="action" required>
            <QuestionnaireTitle>What should the agent do next?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Use the displayed shortcut or navigate with the keyboard.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="inspect">Inspect the implementation</QuestionnaireChoice>
              <QuestionnaireChoice value="tests">Run the relevant tests</QuestionnaireChoice>
              <QuestionnaireChoice value="patch">Prepare the patch</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <QuestionnaireActions>
            <QuestionnaireSubmit>Confirm action</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </div>
    );
  }
});

Shortcuts.test("Shortcut keys follow the selected style", async ({ canvas, userEvent }) => {
  const inspect = canvas.getByRole("radio", { name: /inspect the implementation/i });
  await expect(inspect).toHaveAttribute("aria-keyshortcuts", expect.stringMatching(/^a/i));

  await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Shortcut style" }), "numbers");
  await waitFor(() => expect(inspect).toHaveAttribute("aria-keyshortcuts", expect.stringMatching(/^1/)));
  await userEvent.click(inspect);
  await userEvent.keyboard("3");
  await expect(canvas.getByRole("radio", { name: /prepare the patch/i })).toBeChecked();

  await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Shortcut style" }), "none");
  await waitFor(() => expect(inspect).not.toHaveAttribute("aria-keyshortcuts", expect.stringMatching(/^1/)));
});

type ReviewItemName = "detail" | "audience";

export const CustomValidation = meta.story({
  render: function CustomValidationRender() {
    const [item, setItem] = React.useState("detail");
    const [errors, setErrors] = React.useState<Partial<Record<ReviewItemName, string>>>({});
    const detailTitleId = React.useId();
    const audienceTitleId = React.useId();

    const progress = (
      <QuestionnaireProgress
        className="min-w-0"
        render={(props, state) => (
          <div {...props}>
            {state.current} / {state.total}
          </div>
        )}
      />
    );

    function clearError(name: ReviewItemName) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }

    return (
      <Questionnaire
        className="mx-auto max-w-md"
        item={item}
        items={[
          { name: "detail", required: true },
          { name: "audience", required: true }
        ]}
        onItemChange={setItem}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const detail = formData.get("detail");
          const audience = formData.get("audience");

          if (audience === "public" && detail === "summary") {
            setErrors({ detail: "Public answers need enough context. Choose a complete answer." });
            setItem("detail");
            return;
          }

          setErrors({});
          toast("Agent response configured", { description: `Detail: ${detail} · Audience: ${audience}` });
        }}
      >
        <Card className="w-full">
          <QuestionnaireItem aria-labelledby={detailTitleId} invalid={Boolean(errors.detail)} name="detail" required>
            <CardHeader>
              <QuestionnaireTitle id={detailTitleId} render={<CardTitle />}>
                How much detail should the answer include?
              </QuestionnaireTitle>
              <QuestionnaireDescription>Choose the response depth.</QuestionnaireDescription>
              <CardAction>{progress}</CardAction>
            </CardHeader>
            <CardContent>
              <QuestionnaireChoices>
                <QuestionnaireChoice onChange={() => clearError("detail")} value="summary">
                  Concise summary
                </QuestionnaireChoice>
                <QuestionnaireChoice onChange={() => clearError("detail")} value="complete">
                  Complete answer
                </QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError>{errors.detail}</QuestionnaireError>
            </CardContent>
          </QuestionnaireItem>

          <QuestionnaireItem
            aria-labelledby={audienceTitleId}
            invalid={Boolean(errors.audience)}
            name="audience"
            required
          >
            <CardHeader>
              <QuestionnaireTitle id={audienceTitleId} render={<CardTitle />}>
                Who will read the answer?
              </QuestionnaireTitle>
              <QuestionnaireDescription>Public answers require complete context.</QuestionnaireDescription>
              <CardAction>{progress}</CardAction>
            </CardHeader>
            <CardContent>
              <QuestionnaireChoices>
                <QuestionnaireChoice onChange={() => clearError("audience")} value="team">
                  My team
                </QuestionnaireChoice>
                <QuestionnaireChoice onChange={() => clearError("audience")} value="public">
                  Public audience
                </QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError>{errors.audience}</QuestionnaireError>
            </CardContent>
          </QuestionnaireItem>

          <CardFooter>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireNext>Next</QuestionnaireNext>
              <QuestionnaireSubmit>Validate answers</QuestionnaireSubmit>
            </QuestionnaireActions>
          </CardFooter>
        </Card>
      </Questionnaire>
    );
  }
});

CustomValidation.test("A rejected answer set returns to the invalid question", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /concise summary/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await userEvent.click(canvas.getByRole("radio", { name: /public audience/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Validate answers" }));

  await expect(await canvas.findByRole("alert")).toHaveTextContent("Public answers need enough context.");
  await expect(canvas.getByRole("group", { name: "How much detail should the answer include?" })).toBeVisible();

  await userEvent.click(canvas.getByRole("radio", { name: /complete answer/i }));
  await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
});

const checkpointLabels: Record<string, string> = {
  checks: "Verification",
  output: "Final output",
  scope: "Change scope"
};

export const Controlled = meta.story({
  render: function ControlledRender() {
    const [item, setItem] = React.useState("scope");

    return (
      <div className="mx-auto flex w-full max-w-md flex-col gap-4">
        <p className="text-muted-foreground self-end text-sm" role="status">
          Current checkpoint: {checkpointLabels[item]}
        </p>

        <Questionnaire
          item={item}
          items={[
            { name: "scope", required: true },
            { name: "checks", required: true },
            { name: "output", required: true }
          ]}
          onItemChange={setItem}
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            toast("Agent workflow configured", {
              description: `Scope: ${formData.get("scope") ?? "None"} · Verification: ${formData.get("checks") ?? "None"} · Output: ${formData.get("output") ?? "None"}`
            });
          }}
        >
          <QuestionnaireProgress />

          <QuestionnaireItem name="scope" required>
            <QuestionnaireTitle>What may the agent change?</QuestionnaireTitle>
            <QuestionnaireDescription>
              The host stores the active checkpoint while Questionnaire navigates.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="component">Only the target component</QuestionnaireChoice>
              <QuestionnaireChoice value="tests">Component and related tests</QuestionnaireChoice>
              <QuestionnaireChoice value="feature">The complete feature area</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <QuestionnaireItem name="checks" required>
            <QuestionnaireTitle>Which verification level should it use?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
              <QuestionnaireChoice value="package">Package tests and typecheck</QuestionnaireChoice>
              <QuestionnaireChoice value="full">Full workspace verification</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <QuestionnaireItem name="output" required>
            <QuestionnaireTitle>What should the agent return when finished?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="summary">Concise summary</QuestionnaireChoice>
              <QuestionnaireChoice value="diff">Summary with changed files</QuestionnaireChoice>
              <QuestionnaireChoice value="handoff">Detailed implementation handoff</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>

          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext>Next</QuestionnaireNext>
            <QuestionnaireSubmit>Save workflow</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </div>
    );
  }
});

Controlled.test("Host state follows navigation", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /only the target component/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));

  await expect(canvas.getByRole("status")).toHaveTextContent("Current checkpoint: Verification");
});

export const Resumed = meta.story({
  render() {
    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="verification"
        items={[{ name: "change", required: true }, { name: "verification", required: true }, { name: "notes" }]}
        onReset={() => toast("Saved answers restored")}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Draft updated", {
            description: `Migration: ${formData.get("change") ?? "None"} · Verification: ${formData.getAll("verification").join(", ") || "None"} · Notes: ${formData.get("notes") || "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="change" required>
          <QuestionnaireTitle>What kind of migration is this?</QuestionnaireTitle>
          <QuestionnaireDescription>This answer was saved during the previous session.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice defaultChecked value="incremental">
              Incremental migration
            </QuestionnaireChoice>
            <QuestionnaireChoice value="cutover">Single cutover</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem multiple name="verification" required>
          <QuestionnaireTitle>How should the migration be verified?</QuestionnaireTitle>
          <QuestionnaireDescription>These checks were selected during the previous session.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice defaultChecked value="tests">
              Run migration tests
            </QuestionnaireChoice>
            <QuestionnaireChoice defaultChecked value="typecheck">
              Run the typecheck
            </QuestionnaireChoice>
            <QuestionnaireChoice value="manual">Perform a manual smoke test</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="notes">
          <QuestionnaireTitle>Anything else the agent should remember?</QuestionnaireTitle>
          <QuestionnaireDescription>This note was saved with the draft.</QuestionnaireDescription>
          <QuestionnaireInput aria-label="Saved migration note" defaultValue="Keep the existing public API stable." />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <Button type="reset" variant="outline">
            Reset changes
          </Button>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Update draft</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

Resumed.test("Starts on the saved question and Reset restores saved answers", async ({ canvas, userEvent }) => {
  const manual = canvas.getByRole("checkbox", { name: /manual smoke test/i });
  await expect(canvas.getByRole("progressbar")).toHaveTextContent("Question 2 of 3");
  await expect(canvas.getByRole("checkbox", { name: /run migration tests/i })).toBeChecked();

  await userEvent.click(manual);
  await expect(manual).toBeChecked();
  await userEvent.click(canvas.getByRole("button", { name: "Reset changes" }));
  await waitFor(() => expect(manual).not.toBeChecked());
});

export const ConditionalItems = meta.story({
  render: function ConditionalItemsRender() {
    const [runtime, setRuntime] = React.useState("local");
    const items = React.useMemo(
      () => [
        { name: "runtime", required: true },
        { disabled: runtime !== "cloud", name: "environment", required: true },
        { name: "approval", required: true }
      ],
      [runtime]
    );

    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="runtime"
        items={items}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Execution plan saved", {
            description: `Runtime: ${formData.get("runtime") ?? "None"} · Environment: ${formData.get("environment") ?? "Not applicable"} · Approval: ${formData.get("approval") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="runtime" required>
          <QuestionnaireTitle>Where should the agent run?</QuestionnaireTitle>
          <QuestionnaireDescription>Cloud runs add an environment question to this flow.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice checked={runtime === "local"} onChange={() => setRuntime("local")} value="local">
              Local workspace
            </QuestionnaireChoice>
            <QuestionnaireChoice checked={runtime === "cloud"} onChange={() => setRuntime("cloud")} value="cloud">
              Cloud workspace
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem disabled={runtime !== "cloud"} name="environment" required>
          <QuestionnaireTitle>Which cloud environment should it use?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="preview">Preview</QuestionnaireChoice>
            <QuestionnaireChoice value="staging">Staging</QuestionnaireChoice>
            <QuestionnaireChoice value="isolated">Isolated sandbox</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="approval" required>
          <QuestionnaireTitle>When should the agent request approval?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="writes">Before writing files</QuestionnaireChoice>
            <QuestionnaireChoice value="commands">Before running commands</QuestionnaireChoice>
            <QuestionnaireChoice value="sensitive">Only for sensitive actions</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Save execution plan</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

ConditionalItems.test("An enabled question joins the progress", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("progressbar")).toHaveTextContent("Question 1 of 2");
  await userEvent.click(canvas.getByRole("radio", { name: /cloud workspace/i }));
  await waitFor(() => expect(canvas.getByRole("progressbar")).toHaveTextContent("Question 1 of 3"));
});

type NavigationItemName = "permission" | "verification";

export const DisabledNavigation = meta.story({
  render: function DisabledNavigationRender() {
    const [item, setItem] = React.useState<NavigationItemName>("permission");
    const [statuses, setStatuses] = React.useState<Record<NavigationItemName, QuestionnaireItemStatus>>({
      permission: "unanswered",
      verification: "unanswered"
    });
    const unanswered = statuses[item] === "unanswered";

    function setStatus(name: NavigationItemName, status: QuestionnaireItemStatus) {
      setStatuses((current) => ({ ...current, [name]: status }));
    }

    return (
      <Questionnaire
        className="mx-auto max-w-md"
        item={item}
        items={[
          { name: "permission", required: true },
          { name: "verification", required: true }
        ]}
        onItemChange={(nextItem) => setItem(nextItem as NavigationItemName)}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Permissions saved", {
            description: `Permission: ${formData.get("permission") ?? "None"} · Verification: ${formData.get("verification") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem name="permission" onStatusChange={(status) => setStatus("permission", status)} required>
          <QuestionnaireTitle>What may the agent modify?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Next is intentionally disabled until an answer is selected.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="files">Project files</QuestionnaireChoice>
            <QuestionnaireChoice value="tests">Project files and tests</QuestionnaireChoice>
            <QuestionnaireChoice value="config">Files, tests, and configuration</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="verification" onStatusChange={(status) => setStatus("verification", status)} required>
          <QuestionnaireTitle>What must pass before completion?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tests">Tests</QuestionnaireChoice>
            <QuestionnaireChoice value="types">Tests and types</QuestionnaireChoice>
            <QuestionnaireChoice value="all">Tests, types, and visual QA</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext className="data-[status=unanswered]:opacity-50" disabled={unanswered} variant="secondary">
            Next
          </QuestionnaireNext>
          <QuestionnaireSubmit disabled={unanswered}>Save permissions</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

DisabledNavigation.test("Next is enabled only once the question is answered", async ({ canvas, userEvent }) => {
  const next = canvas.getByRole("button", { name: "Next" });
  await expect(next).toBeDisabled();
  await userEvent.click(canvas.getByRole("radio", { name: /^project files$/i }));
  await waitFor(() => expect(next).toBeEnabled());
});

export const CustomProgress = meta.story({
  render() {
    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="scope"
        items={[
          { name: "scope", required: true },
          { name: "strategy", required: true },
          { name: "tests", required: true },
          { name: "delivery", required: true }
        ]}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Pull request plan ready", {
            description: `Scope: ${formData.get("scope") ?? "None"} · Commits: ${formData.get("strategy") ?? "None"} · Tests: ${formData.get("tests") ?? "None"} · Delivery: ${formData.get("delivery") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress
          className="w-full"
          render={(props, state) => (
            <div {...props}>
              <div aria-hidden="true" className="mb-2 flex gap-1.5">
                {Array.from({ length: state.total }, (_, index) => index + 1).map((step) => (
                  <span
                    className={
                      step <= state.current
                        ? "bg-primary h-1.5 flex-1 rounded-full"
                        : "bg-muted h-1.5 flex-1 rounded-full"
                    }
                    key={step}
                  />
                ))}
              </div>
              <span>
                Checkpoint {state.current} of {state.total}
              </span>
            </div>
          )}
        />

        <QuestionnaireItem name="scope" required>
          <QuestionnaireTitle>How large is the change?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="small">Small patch</QuestionnaireChoice>
            <QuestionnaireChoice value="medium">Feature-sized change</QuestionnaireChoice>
            <QuestionnaireChoice value="large">Cross-package change</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="strategy" required>
          <QuestionnaireTitle>How should commits be organized?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="single">Single commit</QuestionnaireChoice>
            <QuestionnaireChoice value="logical">Logical commits</QuestionnaireChoice>
            <QuestionnaireChoice value="squash">Squash before review</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="tests" required>
          <QuestionnaireTitle>Which tests should run?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
            <QuestionnaireChoice value="package">Package suite</QuestionnaireChoice>
            <QuestionnaireChoice value="workspace">Full workspace</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem name="delivery" required>
          <QuestionnaireTitle>How should the work be delivered?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="patch">Patch only</QuestionnaireChoice>
            <QuestionnaireChoice value="commit">Committed locally</QuestionnaireChoice>
            <QuestionnaireChoice value="branch">Push a review branch</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Finish plan</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

CustomProgress.test("The render prop receives the position", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("progressbar")).toHaveTextContent("Checkpoint 1 of 4");
  await userEvent.click(canvas.getByRole("radio", { name: /small patch/i }));
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await expect(canvas.getByRole("progressbar")).toHaveTextContent("Checkpoint 2 of 4");
});

const animatedItemClassName =
  "data-[active]:animate-in data-[active]:fade-in-0 data-[active]:slide-in-from-bottom-2 data-[active]:duration-300 motion-reduce:animate-none";

export const AnimatedItems = meta.story({
  render() {
    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="task"
        items={[
          { name: "task", required: true },
          { name: "review", required: true },
          { name: "delivery", required: true }
        ]}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Agent workflow saved", {
            description: `Task: ${formData.get("task") ?? "None"} · Review: ${formData.get("review") ?? "None"} · Delivery: ${formData.get("delivery") ?? "None"}`
          });
        }}
      >
        <QuestionnaireProgress />

        <QuestionnaireItem className={animatedItemClassName} name="task" required>
          <QuestionnaireTitle>What should the agent do?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose the task for this run.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="implement">Implement the requested change</QuestionnaireChoice>
            <QuestionnaireChoice value="debug">Debug the current behavior</QuestionnaireChoice>
            <QuestionnaireChoice value="review">Review the implementation</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem className={animatedItemClassName} name="review" required>
          <QuestionnaireTitle>How should the work be reviewed?</QuestionnaireTitle>
          <QuestionnaireDescription>Select the verification depth.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="targeted">Targeted checks</QuestionnaireChoice>
            <QuestionnaireChoice value="complete">Complete test suite</QuestionnaireChoice>
            <QuestionnaireChoice value="manual">Tests and manual QA</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireItem className={animatedItemClassName} name="delivery" required>
          <QuestionnaireTitle>How should the result be delivered?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose the final handoff format.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="summary">Concise summary</QuestionnaireChoice>
            <QuestionnaireChoice value="diff">Summary and changed files</QuestionnaireChoice>
            <QuestionnaireChoice value="handoff">Detailed review handoff</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>

        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Save workflow</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    );
  }
});

export const InCard = meta.story({
  render: function InCardRender() {
    const taskTitleId = React.useId();
    const outputTitleId = React.useId();

    return (
      <Questionnaire
        className="mx-auto max-w-md"
        defaultItem="task"
        items={[
          { choices: [{ value: "fix" }, { value: "refactor" }, { value: "docs" }], name: "task", required: true },
          { choices: [{ value: "summary" }, { value: "files" }, { value: "review" }], name: "output", required: true }
        ]}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          toast("Agent task created", {
            description: `Task: ${formData.get("task") ?? "None"} · Handoff: ${formData.get("output") ?? "None"}`
          });
        }}
        shortcuts="numbers"
      >
        <Card>
          <QuestionnaireItem aria-labelledby={taskTitleId} name="task" required>
            <CardHeader>
              <QuestionnaireTitle id={taskTitleId} render={<CardTitle />}>
                What should the agent work on?
              </QuestionnaireTitle>
              <QuestionnaireDescription render={<CardDescription />}>
                Choose the task that should be handled next.
              </QuestionnaireDescription>
              <CardAction>
                <QuestionnaireProgress />
              </CardAction>
            </CardHeader>
            <CardContent>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="fix">Fix the failing tests</QuestionnaireChoice>
                <QuestionnaireChoice value="refactor">Refactor the data layer</QuestionnaireChoice>
                <QuestionnaireChoice value="docs">Update the integration guide</QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </CardContent>
          </QuestionnaireItem>

          <QuestionnaireItem aria-labelledby={outputTitleId} name="output" required>
            <CardHeader>
              <QuestionnaireTitle id={outputTitleId} render={<CardTitle />}>
                What should the final handoff include?
              </QuestionnaireTitle>
              <QuestionnaireDescription render={<CardDescription />}>
                Pick the level of detail needed for review.
              </QuestionnaireDescription>
              <CardAction>
                <QuestionnaireProgress />
              </CardAction>
            </CardHeader>
            <CardContent>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="summary">Summary only</QuestionnaireChoice>
                <QuestionnaireChoice value="files">Summary and changed files</QuestionnaireChoice>
                <QuestionnaireChoice value="review">Full review handoff</QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </CardContent>
          </QuestionnaireItem>

          <CardFooter>
            <QuestionnaireActions className="w-full">
              <QuestionnairePrevious />
              <QuestionnaireNext>Next</QuestionnaireNext>
              <QuestionnaireSubmit>Create task</QuestionnaireSubmit>
            </QuestionnaireActions>
          </CardFooter>
        </Card>
      </Questionnaire>
    );
  }
});

InCard.test("A custom title element still names its question", async ({ canvas }) => {
  await expect(canvas.getByRole("group", { name: "What should the agent work on?" })).toBeVisible();
});

export const InDialog = meta.story({
  render: function InDialogRender() {
    const [open, setOpen] = React.useState(false);
    const scopeTitleId = React.useId();
    const testsTitleId = React.useId();

    return (
      <Dialog onOpenChange={setOpen} open={open}>
        <DialogTrigger asChild>
          <Button variant="outline">Open clarification</Button>
        </DialogTrigger>
        <DialogContent>
          <Questionnaire
            defaultItem="scope"
            items={[
              { name: "scope", required: true },
              { name: "tests", required: true }
            ]}
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              setOpen(false);
              toast("Clarification sent", {
                description: `Scope: ${formData.get("scope") ?? "None"} · Verification: ${formData.get("tests") ?? "None"}`
              });
            }}
          >
            <QuestionnaireItem aria-labelledby={scopeTitleId} name="scope" required>
              <DialogHeader>
                <QuestionnaireProgress />
                <QuestionnaireTitle render={<DialogTitle />}>
                  <span id={scopeTitleId}>Which files are in scope?</span>
                </QuestionnaireTitle>
                <QuestionnaireDescription render={<DialogDescription />}>
                  Choose how broadly the agent can update the workspace.
                </QuestionnaireDescription>
              </DialogHeader>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="component">Component only</QuestionnaireChoice>
                <QuestionnaireChoice value="feature">Complete feature directory</QuestionnaireChoice>
                <QuestionnaireChoice value="workspace">Any related workspace file</QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>

            <QuestionnaireItem aria-labelledby={testsTitleId} name="tests" required>
              <DialogHeader>
                <QuestionnaireProgress />
                <QuestionnaireTitle render={<DialogTitle />}>
                  <span id={testsTitleId}>How much verification is needed?</span>
                </QuestionnaireTitle>
                <QuestionnaireDescription render={<DialogDescription />}>
                  Choose the checks the agent should run before handoff.
                </QuestionnaireDescription>
              </DialogHeader>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
                <QuestionnaireChoice value="package">Package tests</QuestionnaireChoice>
                <QuestionnaireChoice value="full">Full workspace verification</QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <QuestionnaireActions>
                <QuestionnairePrevious />
                <QuestionnaireNext>Next</QuestionnaireNext>
                <QuestionnaireSubmit>Send answer</QuestionnaireSubmit>
              </QuestionnaireActions>
            </DialogFooter>
          </Questionnaire>
        </DialogContent>
      </Dialog>
    );
  }
});

InDialog.test("Answering inside a dialog sends and closes it", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open clarification" }));
  await expect(await screen.findByRole("group", { name: "Which files are in scope?" })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("radio", { name: /component only/i }));
  await userEvent.click(screen.getByRole("button", { name: "Next" }));
  await userEvent.click(screen.getByRole("radio", { name: /targeted tests/i }));
  await userEvent.click(screen.getByRole("button", { name: "Send answer" }));

  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(await screen.findByText("Scope: component · Verification: targeted")).toBeInTheDocument();
});
