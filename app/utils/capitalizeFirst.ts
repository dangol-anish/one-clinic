export function capitalizeFirst(word: string) {
  if (!word) return ""; // handle empty string
  return word.charAt(0).toUpperCase() + word.slice(1);
}
