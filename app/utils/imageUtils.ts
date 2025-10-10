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
  // Handle initial null/undefined image input
  if (!image) {
    return (TableImage as any).src || TableImage;
  }

  let firstImage: string | undefined;

  if (Array.isArray(image)) {
    if (image.length > 0) {
      const firstElement = image[0];
      // Check if the first element is an object and has an 'imageUrl' property
      if (typeof firstElement === 'object' && firstElement !== null && 'imageUrl' in firstElement) {
        firstImage = (firstElement as { imageUrl: string }).imageUrl;
      } else if (typeof firstElement === 'string') {
        // If it's an array of strings
        firstImage = firstElement;
      }
    }
  } else {
    firstImage = image;
  }

  // Robust check for firstImage being a valid string
  if (typeof firstImage !== 'string' || !firstImage) {
    return (TableImage as any).src || TableImage;
  }

  // Case 1: Already a data URL or absolute HTTP/HTTPS URL
  if (firstImage.startsWith("data:") || firstImage.startsWith("http")) {
    return firstImage;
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
    let path = firstImage;
    // Ensure correct path concatenation
    if (baseUrl.endsWith("/") && path.startsWith("/")) {
      path = path.substring(1);
    } else if (!baseUrl.endsWith("/") && !path.startsWith("/")) {
      path = `/${path}`;
    }

    let constructedUrl = `${baseUrl}${path}`;

    // Add /uploads prefix if not already present and not an API path
    if (!path.startsWith("/api/") && !path.startsWith("/uploads/")) {
      constructedUrl = `${baseUrl}/uploads${path}`;
    }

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