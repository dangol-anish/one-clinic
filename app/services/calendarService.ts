import axios from "axios";

export interface CalendarEvent {
  id: number;
  date: string | null; // YYYY-MM-DD
  status: string; // e.g., "SCHEDULED", "CONFIRMED", "COMPLETED"
  paymentStatus: string; // e.g., "PAID", "UNPAID"
  serviceType: "PROCEDURE" | "LAB_TEST" | "PRODUCT";
  patientName: string;
  doctorName: string | null;
  serviceName: string | null;
  serviceImage: string | null; // URL to the service image, prefixed with /api/uploads/
  estimatedDuration: string | number | null; // e.g., "30 minutes" for procedure, 7 for lab test (days)
  price: number | null;
  timeSlot: string | null; // e.g., "09:00 - 10:00"
}

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const getCalendarData = async (
  clinicId: number,
  startDate?: string,
  endDate?: string
): Promise<{ success: boolean; data: CalendarEvent[]; message: string }> => {
  try {
    let url = `${process.env.NEXT_PUBLIC_BASE_URL}/calendar/${clinicId}`;
    const params = new URLSearchParams();
    if (startDate) {
      params.append("startDate", startDate);
    }
    if (endDate) {
      params.append("endDate", endDate);
    }
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    console.log("getCalendarData - Calling URL:", url);
    const response = await axios.get(url, { headers: getAuthHeaders() });
    console.log("getCalendarData - API Response:", response.data);
    return response.data;
  } catch (err: any) {
    console.error(
      "getCalendarData - API Error:",
      err.response?.data || err.message
    );
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch calendar data"
    );
  }
};
