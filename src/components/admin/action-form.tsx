"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

export interface FieldSpec {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "password" | "textarea" | "markdown" | "select" | "checkbox" | "date" | "number" | "hidden";
  value?: string;
  options?: { value: string; label: string }[];
  help?: string;
  required?: boolean;
  max?: number;
  placeholder?: string;
  wide?: boolean;
  autoComplete?: string;
}

const inputClass =
  "block w-full rounded-lg bg-white px-3 text-sm text-steel-900 ring-1 ring-inset ring-steel-300 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-signal-600";

/**
 * Generic admin form driven by field definitions. Uses a server action through
 * useActionState so validation errors come back without losing what was typed.
 */
export function ActionForm({
  action,
  fields,
  submitLabel = "Save",
  className,
  columns = 1,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  fields: FieldSpec[];
  submitLabel?: string;
  className?: string;
  columns?: 1 | 2;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: true } as FormState);
  const valueOf = (field: FieldSpec) => state.values?.[field.name] ?? field.value ?? "";

  return (
    <form action={formAction} className={cn("space-y-5", className)}>
      {state.errors?.length ? (
        <div role="alert" className="rounded-lg bg-[#FCEAEC] p-4 text-sm text-[#8F2632] ring-1 ring-[#F3C2C8]">
          <ul className="list-disc space-y-1 pl-5">
            {state.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {state.ok && state.message ? (
        <p role="status" className="rounded-lg bg-[#E6F6F0] p-3 text-sm font-medium text-[#0B7A5F]">
          {state.message}
        </p>
      ) : null}

      <div className={cn("grid gap-5", columns === 2 && "sm:grid-cols-2")}>
        {fields.map((field) => {
          const id = `f-${field.name}`;
          if (field.type === "hidden") return <input key={field.name} type="hidden" name={field.name} value={valueOf(field)} />;
          if (field.type === "checkbox") {
            const checked = state.values ? state.values[field.name] === "on" : field.value === "on";
            return (
              <label key={`${field.name}-${state.values ? "s" : "i"}`} className={cn("flex items-start gap-3 rounded-lg bg-steel-50 p-3 ring-1 ring-inset ring-steel-200", columns === 2 && "sm:col-span-2")}>
                <input type="checkbox" name={field.name} defaultChecked={checked} className="mt-0.5 size-4 accent-signal-600" />
                <span>
                  <span className="block text-sm font-medium text-steel-900">{field.label}</span>
                  {field.help ? <span className="mt-0.5 block text-xs leading-relaxed text-steel-500">{field.help}</span> : null}
                </span>
              </label>
            );
          }
          return (
            <div key={field.name} className={cn((field.wide || field.type === "textarea" || field.type === "markdown") && columns === 2 && "sm:col-span-2")}>
              <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-steel-800">
                {field.label}
                {!field.required ? <span className="font-normal text-steel-500"> (optional)</span> : null}
              </label>
              {field.type === "textarea" || field.type === "markdown" ? (
                <textarea
                  id={id}
                  name={field.name}
                  defaultValue={valueOf(field)}
                  rows={field.type === "markdown" ? 16 : 4}
                  maxLength={field.max}
                  placeholder={field.placeholder}
                  className={cn(inputClass, "py-2.5 leading-relaxed", field.type === "markdown" && "font-mono text-[13px]")}
                />
              ) : field.type === "select" ? (
                <select id={id} name={field.name} defaultValue={valueOf(field)} className={cn(inputClass, "h-10")}>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type ?? "text"}
                  defaultValue={field.type === "password" ? undefined : valueOf(field)}
                  maxLength={field.max}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete ?? (field.type === "password" ? "new-password" : "off")}
                  className={cn(inputClass, "h-10")}
                />
              )}
              {field.help ? <p className="mt-1.5 text-xs leading-relaxed text-steel-500">{field.help}</p> : null}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-lg bg-signal-600 px-5 text-sm font-semibold text-white hover:bg-signal-700 disabled:opacity-60"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
