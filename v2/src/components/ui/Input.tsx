import * as React from "react";

interface FieldProps {
  label?: React.ReactNode;
  error?: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
}

function Field({ label, error, hint, htmlFor, children }: FieldProps) {
  if (!label && !error && !hint) return <>{children}</>;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>
          {label}
        </label>
      )}
      {children}
      {error ? (
        <span className="text-[11px]" style={{ color: "var(--app-danger)" }}>{error}</span>
      ) : hint ? (
        <span className="text-[11px]" style={{ color: "var(--app-muted)" }}>{hint}</span>
      ) : null}
    </div>
  );
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, id, className = "", ...rest },
  ref,
) {
  const auto = React.useId();
  const inputId = id ?? (label ? auto : undefined);
  return (
    <Field label={label} error={error} hint={hint} htmlFor={inputId}>
      <input
        ref={ref}
        id={inputId}
        className={`field ${error ? "!border-[var(--app-danger)]" : ""} ${className}`.trim()}
        {...rest}
      />
    </Field>
  );
});

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode;
  error?: string;
  hint?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, hint, id, className = "", children, ...rest },
  ref,
) {
  const auto = React.useId();
  const selectId = id ?? (label ? auto : undefined);
  return (
    <Field label={label} error={error} hint={hint} htmlFor={selectId}>
      <select ref={ref} id={selectId} className={`field ${className}`.trim()} {...rest}>
        {children}
      </select>
    </Field>
  );
});

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  error?: string;
  hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, hint, id, className = "", ...rest },
  ref,
) {
  const auto = React.useId();
  const areaId = id ?? (label ? auto : undefined);
  return (
    <Field label={label} error={error} hint={hint} htmlFor={areaId}>
      <textarea ref={ref} id={areaId} className={`field ${className}`.trim()} {...rest} />
    </Field>
  );
});