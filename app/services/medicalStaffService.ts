import { MedicalStaffDto } from "../form/medicalStaffValidators";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/medical-staff`;

export const medicalStaffService = {
  async onboardMedicalStaff(data: MedicalStaffDto) {
    // 1. Log the complete JSON payload
    const jsonPayload = JSON.stringify(data, null, 2);

    console.log("=".repeat(80));
    console.log("📡 COMPLETE JSON PAYLOAD BEING SENT TO BACKEND");
    console.log("=".repeat(80));
    console.log("🎯 URL:", `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard`);
    console.log("📊 Payload Size:", new Blob([jsonPayload]).size, "bytes");
    console.log("📋 Complete JSON:");
    console.log(jsonPayload);
    console.log("=".repeat(80));

    // 2. Also log minified version for copying
    const minifiedPayload = JSON.stringify(data);
    console.log("📝 MINIFIED JSON (for copying):");
    console.log(minifiedPayload);
    console.log("=".repeat(80));

    // 3. Log each section separately for easier debugging
    console.log("🔍 PAYLOAD BREAKDOWN:");
    console.log("- Clinic ID:", data.clinicId);
    console.log("- Full Name:", data.fullName);
    console.log("- Category:", data.category);
    console.log("- Images count:", data.images?.length || 0);
    console.log("- Documents count:", data.documents?.length || 0);
    console.log("- Working Days count:", data.workingDays?.length || 0);

    if (data.workingDays && data.workingDays.length > 0) {
      console.log("📅 Working Days Details:");
      data.workingDays.forEach((day, index) => {
        console.log(
          `  ${index + 1}. ${day.dayOfWeek} (${day.isActive}) - ${
            day.timeSlots?.length || 0
          } slots`
        );
      });
    }
    console.log("=".repeat(80));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
        body: jsonPayload,
      });

      console.log("📡 Response status:", response.status);
      console.log("📡 Response headers:", response.headers);

      if (!response.ok) {
        let errorMessage = "Failed to onboard medical staff";

        try {
          const errorData = await response.json();
          console.error("❌ Error response:", errorData);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (parseError) {
          console.error("❌ Failed to parse error response:", parseError);
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }

        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log("✅ Success response:", result);
      return result;
    } catch (error) {
      console.error("❌ Network or service error:", error);
      throw error;
    }
  },

  async getMedicalStaffById(clinicId: number, staffId: string) {
    console.log(`Service: Fetching medical staff with ID: ${staffId} for clinic: ${clinicId}`); // Added log
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard/${clinicId}/member/${staffId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      });

      console.log(`Service: Response status for ${staffId}:`, response.status); // Added log

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
          console.error(`Service: Error response for ${staffId}:`, errorData); // Added log
        } catch (parseError) {
          console.error("Service: Failed to parse error response:", parseError); // Added log
        }
        throw new Error(errorData?.message || "Failed to fetch medical staff by ID");
      }

      const result = await response.json();
      console.log(`Service: Success response for ${staffId}:`, result); // Added log
      return result.data; // Assuming the data is nested under a 'data' key
    } catch (error) {
      console.error("Service: Network or service error fetching medical staff by ID:", error); // Modified log
      throw error;
    }
  },

  async updateMedicalStaff(clinicId: number, staffId: string, data: MedicalStaffDto) {
    const jsonPayload = JSON.stringify(data, null, 2);
    console.log("=".repeat(80));
    console.log("📡 COMPLETE JSON PAYLOAD BEING SENT FOR UPDATE");
    console.log("=".repeat(80));
    console.log("🎯 URL:", `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard/${clinicId}/member/${staffId}`);
    console.log("📊 Payload Size:", new Blob([jsonPayload]).size, "bytes");
    console.log("📋 Complete JSON:");
    console.log(jsonPayload);
    console.log("=".repeat(80));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard/${clinicId}/member/${staffId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
        body: jsonPayload,
      });

      if (!response.ok) {
        let errorMessage = "Failed to update medical staff";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (parseError) {
          console.error("❌ Failed to parse error response:", parseError);
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log("✅ Success response:", result);
      return result;
    } catch (error) {
      console.error("❌ Network or service error during update:", error);
      throw error;
    }
  },

  async getDepartments(): Promise<string[]> {
    try {
      const response = await fetch(`${BASE_URL}/departments`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch departments: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data || [];
    } catch (error) {
      console.error("Failed to fetch departments:", error);
      // Return default departments on error
      return [
        "Cardiology",
        "Dermatology",
        "Emergency Medicine",
        "General Medicine",
        "Gynecology",
        "Neurology",
        "Orthopedics",
        "Pediatrics",
        "Radiology",
        "Surgery",
      ];
    }
  },

  async createDepartment(name: string) {
    try {
      const response = await fetch(`${BASE_URL}/departments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create department");
      }

      return response.json();
    } catch (error) {
      console.error("Failed to create department:", error);
      throw error;
    }
  },

  async getAllMedicalStaff(clinicId: string) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch medical staff");
      }

      const result = await response.json();
      return result.data; // Assuming the data is nested under a 'data' key
    } catch (error) {
      console.error("Failed to fetch medical staff:", error);
      throw error;
    }
  },

  async deleteMedicalStaff(clinicId: string, staffId: string) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}/member/${staffId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete medical staff");
      }

      return response.json();
    } catch (error) {
      console.error("Failed to delete medical staff:", error);
      throw error;
    }
  },
};
