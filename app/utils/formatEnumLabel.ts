// utils/formatEnumLabel.ts

/**
 * Converts a snake_case or lowercase enum value into a human-readable label.
 * Examples:
 *   "free_trial" → "Free Trial"
 *   "gynecology_obstetrics" → "Gynecology Obstetrics"
 *   "ent_clinics" → "Ent Clinics"
 */
// utils/formatEnumLabel.ts
export function formatEnumLabel(value: string | undefined): string {
  if (!value) return "";

  return value
    .split("_")
    .map((word) => {
      if (word.toLowerCase() === "ivf") return "IVF";
      if (word.toLowerCase() === "ent") return "ENT";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}
