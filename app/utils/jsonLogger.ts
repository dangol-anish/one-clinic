// utils/jsonLogger.ts
export class JSONLogger {
  /**
   * Logs complete JSON payload with detailed breakdown
   */
  static logBackendPayload(
    data: any,
    endpoint: string = "Backend",
    title?: string
  ) {
    const jsonPayload = JSON.stringify(data, null, 2);
    const minifiedPayload = JSON.stringify(data);
    const payloadSize = new Blob([jsonPayload]).size;

    console.group(`📡 ${title || "BACKEND PAYLOAD"}`);
    console.log("🎯 Endpoint:", endpoint);
    console.log("📊 Payload Size:", payloadSize, "bytes");
    console.log("⏰ Timestamp:", new Date().toISOString());

    console.groupCollapsed("📋 Formatted JSON");
    console.log(jsonPayload);
    console.groupEnd();

    console.groupCollapsed("📝 Minified JSON (for copying)");
    console.log(minifiedPayload);
    console.groupEnd();

    console.groupCollapsed("🔍 Payload Analysis");
    this.analyzeObject(data);
    console.groupEnd();

    console.groupEnd();

    // Also create a downloadable version
    this.createDownloadableJSON(data, title || "backend-payload");
  }

  /**
   * Analyzes object structure and logs key information
   */
  private static analyzeObject(obj: any, path: string = "", depth: number = 0) {
    if (depth > 3) return; // Prevent infinite recursion

    for (const [key, value] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;

      if (value === null) {
        console.log(`🟡 ${currentPath}: null`);
      } else if (value === undefined) {
        console.log(`🔴 ${currentPath}: undefined`);
      } else if (Array.isArray(value)) {
        console.log(`📄 ${currentPath}: Array[${value.length}]`);
        if (value.length > 0 && typeof value[0] === "object") {
          console.log(`   └── Sample item:`, value[0]);
        }
      } else if (typeof value === "object") {
        console.log(
          `📁 ${currentPath}: Object with ${Object.keys(value).length} keys`
        );
        this.analyzeObject(value, currentPath, depth + 1);
      } else if (typeof value === "string" && value.length > 100) {
        console.log(
          `📝 ${currentPath}: String[${value.length}] "${value.substring(
            0,
            50
          )}..."`
        );
      } else {
        console.log(`📋 ${currentPath}:`, value);
      }
    }
  }

  /**
   * Creates a downloadable JSON file for debugging
   */
  private static createDownloadableJSON(data: any, filename: string) {
    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      console.log(`💾 Download JSON: Right-click and save this URL:`);
      console.log(url);

      // Optionally auto-download in development
      if (process.env.NODE_ENV === "development") {
        const a = document.createElement("a");
        a.href = url;
        a.download = `${filename}-${
          new Date().toISOString().split("T")[0]
        }.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log(`📥 JSON file downloaded: ${a.download}`);
      }
    } catch (error) {
      console.error("Failed to create downloadable JSON:", error);
    }
  }

  /**
   * Compare two JSON objects and log differences
   */
  static compareAndLog(
    obj1: any,
    obj2: any,
    title1: string = "Object 1",
    title2: string = "Object 2"
  ) {
    console.group(`🔄 JSON COMPARISON: ${title1} vs ${title2}`);

    const json1 = JSON.stringify(obj1, null, 2);
    const json2 = JSON.stringify(obj2, null, 2);

    if (json1 === json2) {
      console.log("✅ Objects are identical");
    } else {
      console.log("❌ Objects differ");
      console.log(`${title1}:`, obj1);
      console.log(`${title2}:`, obj2);

      // Find differing keys
      this.findDifferences(obj1, obj2, "");
    }

    console.groupEnd();
  }

  private static findDifferences(obj1: any, obj2: any, path: string) {
    const keys1 = Object.keys(obj1 || {});
    const keys2 = Object.keys(obj2 || {});
    const allKeys = new Set([...keys1, ...keys2]);

    for (const key of allKeys) {
      const currentPath = path ? `${path}.${key}` : key;

      if (!(key in obj1)) {
        console.log(`➕ Added in obj2: ${currentPath} = ${obj2[key]}`);
      } else if (!(key in obj2)) {
        console.log(`➖ Removed from obj1: ${currentPath} = ${obj1[key]}`);
      } else if (typeof obj1[key] !== typeof obj2[key]) {
        console.log(
          `🔄 Type changed at ${currentPath}: ${typeof obj1[
            key
          ]} -> ${typeof obj2[key]}`
        );
      } else if (
        typeof obj1[key] === "object" &&
        obj1[key] !== null &&
        obj2[key] !== null
      ) {
        this.findDifferences(obj1[key], obj2[key], currentPath);
      } else if (obj1[key] !== obj2[key]) {
        console.log(
          `🔄 Value changed at ${currentPath}: ${obj1[key]} -> ${obj2[key]}`
        );
      }
    }
  }

  /**
   * Log network request details including headers and body
   */
  static logNetworkRequest(
    url: string,
    method: string,
    headers: any,
    body: any
  ) {
    console.group(`🌐 NETWORK REQUEST`);
    console.log("🎯 URL:", url);
    console.log("📤 Method:", method);
    console.log("📋 Headers:", headers);
    console.log("📦 Body:");

    if (typeof body === "string") {
      try {
        const parsedBody = JSON.parse(body);
        console.log(JSON.stringify(parsedBody, null, 2));
      } catch {
        console.log(body);
      }
    } else {
      console.log(body);
    }

    console.groupEnd();
  }
}

// Usage examples:
/*
// Basic logging
JSONLogger.logBackendPayload(medicalStaffDto, '/api/medical-staff/onboard', 'Medical Staff Onboard');

// Compare form data vs DTO
JSONLogger.compareAndLog(formData, medicalStaffDto, 'Form Data', 'Backend DTO');

// Log network request
JSONLogger.logNetworkRequest(url, 'POST', headers, JSON.stringify(data));
*/
