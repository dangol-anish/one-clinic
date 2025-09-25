/**
 * Generates a safe image source string for Base64 encoded images,
 * providing a fallback to a default placeholder if the input is invalid or missing.
 *
 * @param imageData The Base64 image string or null/undefined.
 * @param defaultPlaceholder The path to a default placeholder image.
 * @returns A valid image src string (data URI or placeholder path).
 */
export const getSafeBase64ImageSrc = (
  imageData: string | null | undefined,
  defaultPlaceholder: string = "/public/default-avatar.png" // Assuming a default path
): string => {
  if (!imageData || typeof imageData !== "string" || imageData.trim() === "") {
    return defaultPlaceholder;
  }

  // Check if it's already a data URI
  if (imageData.startsWith("data:")) {
    const parts = imageData.split("base64,");
    if (parts.length === 2) {
      const base64Content = parts[1];
      // Apply a length check to the actual Base64 content
      // Real Base64 image content is usually much longer than 50 characters.
      if (base64Content.length > 50) { // Adjusted threshold for content length
        return imageData;
      }
    }
    // If it starts with "data:" but isn't a proper base64 data URI, or content is too short, treat as invalid
    return defaultPlaceholder;
  }

  // Assume it's a raw Base64 string, prepend a common MIME type
  // A more robust solution might try to infer type or require it as a parameter
  // For now, defaulting to JPEG as it's common.
  // You might want to adjust this default or add more sophisticated checks.
  const potentialSrc = `data:image/jpeg;base64,${imageData}`;

  // A very basic check for a plausible Base64 string length
  // Real Base64 strings are usually quite long. Short ones are likely invalid or placeholders.
  if (imageData.length < 50) { // Arbitrary threshold, adjust as needed
    return defaultPlaceholder;
  }

  return potentialSrc;
};