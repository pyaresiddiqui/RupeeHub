"use client";

import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

type BaseProps = {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
};

const fieldBase =
  "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-muted transition-colors focus:outline-none focus:bg-paper disabled:opacity-60";

function errorState(error?: string) {
  return error
    ? "border-red-400 focus:border-red-400 focus:shadow-[0_0_0_3px_rgba(248,113,113,0.18)]"
    : "border-line-strong focus:border-cobalt-600 focus:shadow-focus";
}

function Label({ label, name, required }: Pick<BaseProps, "label" | "name" | "required">) {
  return (
    <label htmlFor={name} className="mb-1.5 block text-[0.85rem] font-medium text-ink">
      {label}
      {required && <span className="ml-0.5 text-cobalt-600">*</span>}
    </label>
  );
}

function FieldError({ error, name }: { error?: string; name: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {error}
    </p>
  );
}

export const InputField = forwardRef<
  HTMLInputElement,
  BaseProps & React.InputHTMLAttributes<HTMLInputElement>
>(function InputField({ label, name, error, required, hint, className, ...rest }, ref) {
  return (
    <div>
      <Label label={label} name={name} required={required} />
      <input
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
        className={cn(fieldBase, errorState(error), className)}
        {...rest}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <FieldError error={error} name={name} />
    </div>
  );
});

export const TextareaField = forwardRef<
  HTMLTextAreaElement,
  BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function TextareaField({ label, name, error, required, hint, className, ...rest }, ref) {
  return (
    <div>
      <Label label={label} name={name} required={required} />
      <textarea
        ref={ref}
        id={name}
        name={name}
        rows={5}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(fieldBase, "resize-y", errorState(error), className)}
        {...rest}
      />
      <FieldError error={error} name={name} />
    </div>
  );
});

export const SelectField = forwardRef<
  HTMLSelectElement,
  BaseProps & { options: readonly string[]; placeholder?: string } & React.SelectHTMLAttributes<HTMLSelectElement>
>(function SelectField(
  { label, name, error, required, options, placeholder = "Select an option", className, ...rest },
  ref
) {
  return (
    <div>
      <Label label={label} name={name} required={required} />
      <select
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        defaultValue=""
        className={cn(fieldBase, "appearance-none bg-no-repeat", errorState(error), className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%238A919E' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
          backgroundPosition: "right 0.9rem center",
          paddingRight: "2.5rem",
        }}
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <FieldError error={error} name={name} />
    </div>
  );
});

/** Honeypot field, visually hidden from users. */
export function Honeypot({ register }: { register: React.InputHTMLAttributes<HTMLInputElement> }) {
  return (
    <div className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden>
      <label htmlFor="website">Website (leave blank)</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register} />
    </div>
  );
}
