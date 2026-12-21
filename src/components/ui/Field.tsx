import type { ComponentProps, ReactNode } from "react";

type FieldProps = {
  id: string;
  label: string;
  /** Shown under the field, and read out with it. Leave it out when the answer is fine. */
  error?: string;
};

export function TextField({
  label,
  error,
  ...input
}: FieldProps & Omit<ComponentProps<"input">, "className">) {
  return (
    <FieldFrame id={input.id} label={label} error={error}>
      <input {...input} {...controlProps(input.id, error, "px-3.5")} />
    </FieldFrame>
  );
}

export function SelectField({
  label,
  error,
  ...select
}: FieldProps & Omit<ComponentProps<"select">, "className">) {
  return (
    <FieldFrame id={select.id} label={label} error={error}>
      <select {...select} {...controlProps(select.id, error, "px-3")} />
    </FieldFrame>
  );
}

function FieldFrame({
  id,
  label,
  error,
  children,
}: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-small text-route-dark">
          {error}
        </p>
      )}
    </div>
  );
}

function controlProps(id: string, error: string | undefined, padding: string) {
  return {
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `h-13 w-full rounded-control border-[1.5px] bg-white ${padding} text-ink transition-[border-color] duration-200 ${error ? "border-route" : "border-field"}`,
  };
}
