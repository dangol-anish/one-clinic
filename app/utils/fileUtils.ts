// utils/fileUtils.ts

export interface FileWithBase64 {
  name: string;
  type: string;
  size: number;
  base64: string;
  lastModified: number;
}

/**
 * Convert a File to base64 string
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Convert a File to FileWithBase64 object
 */
export const convertFileToBase64Object = async (
  file: File
): Promise<FileWithBase64> => {
  const base64 = await fileToBase64(file);
  return {
    name: file.name,
    type: file.type,
    size: file.size,
    base64: base64,
    lastModified: file.lastModified,
  };
};

/**
 * Convert multiple files to base64 objects
 */
export const convertFilesToBase64 = async (
  files: File[]
): Promise<FileWithBase64[]> => {
  const promises = files.map((file) => convertFileToBase64Object(file));
  return Promise.all(promises);
};

/**
 * Create a truncated version of base64 for logging
 */
export const truncateBase64ForLogging = (
  base64: string,
  maxLength: number = 100
): string => {
  if (base64.length <= maxLength) {
    return base64;
  }
  const start = base64.substring(0, 50);
  const end = base64.substring(base64.length - 50);
  return `${start}...${end} [${base64.length} chars total]`;
};
