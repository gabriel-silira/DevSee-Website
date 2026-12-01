import type { HTMLAttributes } from "astro/types";
type Details = {
  required?: boolean;
  label: string;
  hint?: string;
  error?: string;
  optionalLabel?: boolean;
};
export type InputProps = Omit<HTMLAttributes<"input">, "type"> &
  Details & {
    type?:
      | "text"
      | "email"
      | "password"
      | "url"
      | "search"
      | "tel"
      | "number"
      | "date"
      | "time"
      | "datetime-local"
      | "month"
      | "week";
  };
export type TextareaProps = HTMLAttributes<"textarea"> &
  Details & { value?: string };
export type CheckboxProps = Omit<HTMLAttributes<"input">, "type"> & Details;
export type SelectProps = HTMLAttributes<"select"> &
  Details & {
    options: readonly { value: string; label: string; disabled?: boolean }[];
    value?: string | string[];
    placeholder?: string;
  };
