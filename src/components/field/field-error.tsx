import * as React from "react";

import { cn } from "~/utils";

export type FieldErrorProps = React.ComponentProps<"div"> & {
  /** The message. Takes precedence over `errors`. */
  children?: React.ReactNode;
  /**
   * Errors of a form library or a schema validator. One distinct message is shown as text, several as a list; repeated
   * messages are shown once.
   */
  errors?: Array<{ message?: string } | undefined>;
};

/** The validation message of a field. Renders nothing when there is no message. */
export function FieldError({ className, children, errors, ...props }: FieldErrorProps) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()];

    if (uniqueErrors?.length === 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className="ms-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map((error) => (error?.message ? <li key={error.message}>{error.message}</li> : null))}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      className={cn("text-error-text text-sm font-normal", className)}
      data-slot="field-error"
      role="alert"
      {...props}
    >
      {content}
    </div>
  );
}
