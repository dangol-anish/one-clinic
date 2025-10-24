import { base64ToDataUrl } from "./base64ToUrl";
import TableImage from "@/public/dashboard/admin/team/TableImage.svg";

/**
 * Generates a safe image source string for various image formats, including
 * relative paths, full URLs, raw Base64 strings, or null/undefined values.
 * It provides a fallback to a default placeholder if the input is invalid or missing.
 *
 * @param image The image data, which can be a URL, path, Base64 string, or null.
 * @returns A valid image src string (data URI, full URL, or placeholder path).
 */
export const getAvatarSrc = (image: string | string[] | undefined): string => {
  console.log("getAvatarSrc image:", image);
  // Handle initial null/undefined image input
  if (!image) {
    return (TableImage as any).src || TableImage;
  }

  let firstImage: string | undefined;

  if (Array.isArray(image)) {
    if (image.length > 0) {
      const firstElement = image[0];
      // Check if the first element is an object and has an 'imageUrl' property
      if (
        typeof firstElement === "object" &&
        firstElement !== null &&
        "imageUrl" in firstElement
      ) {
        firstImage = (firstElement as { imageUrl: string }).imageUrl;
      } else if (typeof firstElement === "string") {
        // If it's an array of strings
        firstImage = firstElement;
      }
    }
  } else {
    firstImage = image;
  }

  // Robust check for firstImage being a valid string
  if (typeof firstImage !== "string" || !firstImage) {
    return (TableImage as any).src || TableImage;
  }

  // Case 1: Already a data URL or absolute HTTP/HTTPS URL
  if (firstImage.startsWith("data:") || firstImage.startsWith("http")) {
    return firstImage;
  }

  // Added: Check for "N/A" or similar placeholder indicating no valid image
  if (firstImage.toLowerCase() === "n/a" || firstImage.toLowerCase() === "na") {
    return (TableImage as any).src || TableImage;
  }

  // Case 2: Raw base64 string (without "data:" prefix) - from original
  // This check needs to be before the relative path check, as a base64 string might not start with '/'
  if (!firstImage.startsWith("/") && firstImage.length > 100) {
    return `data:image/jpeg;base64,${firstImage}`;
  }

  // Case 3: Relative path - from original, with base URL construction
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token") || sessionStorage.getItem("token")
      : null;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (baseUrl) {
    // 1. Normalize base URL to not have a trailing slash
    const normalizedBaseUrl = baseUrl.endsWith("/")
      ? baseUrl.slice(0, -1)
      : baseUrl;

    // 2. Determine the correct API base, adding /api if it's not already there
    const apiBase = normalizedBaseUrl.endsWith("/api")
      ? normalizedBaseUrl
      : `${normalizedBaseUrl}/api`;

    // 3. Normalize image path to remove any leading 'uploads/' or '/'
    let cleanPath = firstImage;
    if (cleanPath.startsWith("/")) {
      cleanPath = cleanPath.substring(1);
    }
    if (cleanPath.startsWith("uploads/")) {
      cleanPath = cleanPath.substring("uploads/".length);
    }

    // 4. Construct the final URL
    const constructedUrl = `${apiBase}/uploads/${cleanPath}`;

    return `${constructedUrl}${token ? `?token=${token}` : ""}`;
  }

  // Fallback if baseUrl is not defined or other cases
  return firstImage;
};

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

  if (imageData.startsWith("data:")) {
    const parts = imageData.split("base64,");
    if (parts.length === 2) {
      const base64Content = parts[1];
      if (base64Content.length > 50) {
        return imageData;
      }
    }
    return defaultPlaceholder;
  }

  const potentialSrc = `data:image/jpeg;base64,${imageData}`;

  if (imageData.length < 50) {
    return defaultPlaceholder;
  }

  return potentialSrc;
};
