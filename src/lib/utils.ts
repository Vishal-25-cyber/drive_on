export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function normalizeIndianPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Focuses the first invalid form input matched in order from `fieldIdMap`.
 */
export function focusFirstErrorField(
  errors: Record<string, string>,
  fieldIdMap: Record<string, string>
): void {
  if (typeof document === "undefined") return;
  for (const [field, elementId] of Object.entries(fieldIdMap)) {
    if (errors[field]) {
      const target = document.getElementById(elementId);
      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      break;
    }
  }
}
