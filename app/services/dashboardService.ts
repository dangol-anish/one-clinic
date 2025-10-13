import axios from "axios";
import { AdminDashboardData } from "@/app/store/slices/dashboardSlice";

// Define a basic interface for the dashboard data.
// The actual structure may be more complex.
export interface DashboardData {
  totalPatients: number;
  totalAppointments: number;
  revenue: number;
  // Add other relevant dashboard metrics
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Helper function to get headers
const getHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};



// New API Function to fetch all admin dashboard details from the consolidated endpoint
export const getAdminDashboardAllDetails = async (
  clinicId: string
): Promise<ApiResponse<AdminDashboardData>> => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}/all-details`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch all admin dashboard details"
    );
  }
};