export function fieldAttributes(
  id: string | null | undefined,
  hint?: string,
  error?: string,
  describedBy?: string | null,
) {
  const fieldId = id || `field-${crypto.randomUUID()}`;
  return {
    id: fieldId,
    "aria-describedby":
      [describedBy, hint && fieldId + "-hint", error && fieldId + "-error"]
        .filter(Boolean)
        .join(" ") || undefined,
  };
}
export const controlClasses =
  "min-h-target w-full min-w-0 rounded-sm border border-border-interactive bg-page px-3 py-2 text-foreground placeholder:text-muted aria-invalid:border-error disabled:cursor-not-allowed disabled:border-dashed disabled:text-disabled";
