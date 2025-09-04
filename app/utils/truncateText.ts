/**
 * Truncates a string to a specified length and appends "..." if exceeded.
 * @param text - The input string to truncate.
 * @param maxLength - The maximum length of the string before truncation.
 * @returns The truncated string with "..." if needed.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}
