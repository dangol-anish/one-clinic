import { PatientFormData } from "@/app/store/slices/patientSlice";
import axios from "axios";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("patientToken") ||
    sessionStorage.getItem("patientToken");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const addPatient = async (patientData: PatientFormData) => {
  try {
    console.log(patientData);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients`,
      patientData,
      { headers: getAuthHeaders() }
    );

    if (response.data && response.data.success === false) {
      throw new Error(response.data.message || "Failed to add patient due to backend logic.");
    }
    return response.data;
  } catch (err: any) {
    console.log("Backend error response data:", err.response?.data);
    throw new Error(
      err.response?.data?.message || err.message || "Failed to add patient"
    );
  }
};

export const getPatients = async (clinicId: string) => {
  if (!clinicId) {
    throw new Error("Clinic ID is required to fetch patients by clinic.");
  }
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/by-clinic/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch patients"
    );
  }
};

export const getPatientById = async (id: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${id}`,
      { headers: getAuthHeaders() }
    );
    console.log("Service: getPatientById response:", response.data);
    // Return the full response to let the slice handle data extraction
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch patient with ID ${id}`
    );
  }
};

export const updatePatient = async (
  id: string,
  patientData: PatientFormData
) => {
  try {
    console.log("Service: Updating patient", id, "with data:", patientData);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {
      id: patientId,
      familyMembers,
      healthProblems,
      accountPin,
      ...patientOnlyData
    } = patientData;
    const response = await axios.patch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${id}`,
      patientOnlyData,
      { headers: getAuthHeaders() }
    );

    console.log("Service: Update response:", response.data);
    // Return the full response to match other services
    return response.data;
  } catch (err: any) {
    console.error("Service: Update error:", err);
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update patient with ID ${id}`
    );
  }
};

export const deletePatient = async (id: string) => {
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete patient with ID ${id}`
    );
  }
};

export const getPatientDashboardData = async (patientId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${patientId}/summary`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch patient dashboard data for patient with ID ${patientId}`
    );
  }
};

export const getPatientManageAppointments = async (patientId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${patientId}/manage-appointments`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch manage appointments for patient with ID ${patientId}`
    );
  }
};

export const getPatientServiceRequest = async (patientId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/${patientId}/service-request`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch service request for patient with ID ${patientId}`
    );
  }
};
