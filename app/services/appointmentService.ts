import axios from "axios";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const getPatientsByClinic = async (clinicId: number) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/by-clinic/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch patients by clinic"
    );
  }
};

export const getMarketplaceServices = async (clinicId: number) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/marketplace/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch marketplace services"
    );
  }
};

export const getDoctorsByProcedure = async (
  clinicId: number,
  procedureId: number
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}/doctors?procedureId=${procedureId}`,
      { headers: getAuthHeaders() }
    );

    console.log(response.data);
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch doctors by procedure"
    );
  }
};
