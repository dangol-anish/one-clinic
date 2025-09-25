import axios from "axios";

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
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
  };
};

// API Function to fetch dashboard data
export const getDashboardData = async (
  clinicId: string
): Promise<ApiResponse<DashboardData>> => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch dashboard data"
    );
  }
};

export const getNextUpcomingAppointment = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}/next-appointment`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch next upcoming appointment"
    );
  }
};

export const getMedicalTeamStatus = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}/medical-team-status`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch medical team status"
    );
  }
};

export const getMedicalTeamDetails = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}/medical-team-details`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch medical team details"
    );
  }
};

export const getAppointmentsDetails = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/${clinicId}/appointments-details`,
      { headers: getHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch appointments details"
    );
  }
};