// utils/base64ToDataUrl.ts
export function base64ToDataUrl(base64: string, mimeType = "image/png") {
  if (!base64) return "";
  return `data:${mimeType};base64,${base64}`;
}
