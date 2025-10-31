import axios from "axios";

export interface PatientAuthPayload {
  mobileNumber: string;
  accountPin: string;
}

export const authenticatePatient = async (payload: PatientAuthPayload) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/authenticate`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      }
    );
    return response.data;
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      throw new Error(
        err.response?.data?.message ||
          JSON.stringify(err.response?.data) ||
          err.message ||
          "Failed to authenticate patient. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};

const getAuthHeaders = (token?: string) => {
  const authToken =
    token || localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${authToken}`,
  };
};

export const getPatientAccountDetails = async (
  patientId: string,
  token?: string
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${patientId}/account`,
      { headers: getAuthHeaders(token) }
    );
    return response.data;
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      throw new Error(
        err.response?.data?.message ||
          JSON.stringify(err.response?.data) ||
          err.message ||
          "Failed to fetch patient account details. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};
