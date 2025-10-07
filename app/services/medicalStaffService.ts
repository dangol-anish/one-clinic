import axios from "axios";

export interface MedicalStaffPayload {
  fullName: string;
  profilePicture?: string | null;
  specialization?: string;
  email?: string;
  phone?: string;
  isActive?: boolean;
  // Add any other fields that are part of medical staff onboarding/update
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

export const onboardMedicalStaff = async (payload: MedicalStaffPayload) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to onboard medical staff"
    );
  }
};

export const getMedicalStaff = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    console.log(
      "Rawest API response from medicalStaffService (getMedicalStaff):",
      response
    );
    return response.data;
  } catch (err: any) {
    console.error("Error in getMedicalStaff service:", err);
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch medical staff"
    );
  }
};

export const getMedicalStaffById = async (
  clinicId: string,
  staffId: string
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}/member/${staffId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch medical staff with ID ${staffId}`
    );
  }
};

export const updateMedicalStaff = async (
  clinicId: string,
  staffId: string,
  payload: Partial<MedicalStaffPayload>
) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/onboard/${clinicId}/member/${staffId}`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update medical staff with ID ${staffId}`
    );
  }
};

export const deleteMedicalStaff = async (clinicId: string, staffId: string) => {
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}/member/${staffId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete medical staff with ID ${staffId}`
    );
  }
};
