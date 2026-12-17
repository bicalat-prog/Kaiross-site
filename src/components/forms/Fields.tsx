import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-xs border border-line-strong bg-ink/40 px-4 py-3.5 text-base text-paper placeholder:text-mineral/70 transition-colors duration-(--duration-fast) hover:border-paper/40 focus:border-electric-soft focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-danger";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2.5 flex items-baseline justify-between gap-4 text-[0.95rem] font-medium">
      <span>{children}</span>
      {optional && <span className="text-sm font-normal text-mineral">Facultatif</span>}
    </label>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-danger">
      {message}
    </p>
  );
}

type BaseProps = { name: string; label: string; error?: string; hint?: string; optional?: boolean; className?: string };

function describedBy(name: string, error?: string, hint?: string) {
  return [hint ? `${name}-hint` : null, error ? `${name}-error` : null].filter(Boolean).join(" ") || undefined;
}

export function TextField({ name, label, error, hint, optional, className, ...props }: BaseProps & ComponentProps<"input">) {
  return (
    <div className={className}>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        required={!optional}
        className={control}
        {...props}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-sm text-mineral">
          {hint}
        </p>
      )}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export function TextArea({ name, label, error, hint, optional, className, ...props }: BaseProps & ComponentProps<"textarea">) {
  return (
    <div className={className}>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        rows={6}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        required={!optional}
        className={cn(control, "min-h-40 resize-y leading-relaxed")}
        {...props}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-sm text-mineral">
          {hint}
        </p>
      )}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  error,
  options,
  optional,
  className,
  placeholder = "Sélectionnez…",
  ...props
}: BaseProps & ComponentProps<"select"> & { options: readonly string[]; placeholder?: string }) {
  return (
    <div className={className}>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error)}
          required={!optional}
          defaultValue=""
          className={cn(control, "appearance-none pr-12")}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-mineral">
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

/** Groupe de choix exclusifs présentés comme des options cliquables. */
export function ChoiceGroup({
  name,
  legend,
  options,
  error,
  defaultValue,
  columns = 2,
}: {
  name: string;
  legend: string;
  options: readonly string[];
  error?: string;
  defaultValue?: string;
  columns?: 2 | 3;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-3 text-[0.95rem] font-medium">{legend}</legend>
      <div className={cn("grid gap-2", columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((option, i) => (
          <label
            key={option}
            className="group relative flex min-h-13 cursor-pointer items-center gap-3 rounded-xs border border-line-strong px-4 py-3 transition-colors duration-(--duration-fast) hover:border-paper/40 has-checked:border-electric-soft has-checked:bg-electric/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-electric-soft"
          >
            <input
              type="radio"
              name={name}
              value={option}
              defaultChecked={defaultValue === option}
              required={i === 0}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-line-strong peer-checked:border-electric-soft"
            >
              <span className="size-2 scale-0 rounded-full bg-electric-soft transition-transform duration-(--duration-fast) group-has-checked:scale-100" />
            </span>
            <span className="text-[0.95rem]">{option}</span>
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  );
}

/** Champ piège invisible pour les robots (la durée de saisie est ajoutée à l’envoi). */
export function SpamTrap() {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label htmlFor="website">Ne pas remplir ce champ</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

/** Place le focus sur le premier champ invalide, dans l’ordre d’affichage. */
export function focusFirstInvalid(form: HTMLFormElement | null) {
  const invalid = form?.querySelector<HTMLElement>('[aria-invalid="true"]');
  if (!invalid) return false;
  const target = invalid.tagName === "FIELDSET" ? invalid.querySelector<HTMLElement>("input:checked, input") : invalid;
  target?.focus();
  return Boolean(target);
}
