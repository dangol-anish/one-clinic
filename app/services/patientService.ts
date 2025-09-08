import { PatientFormData } from "@/app/store/slices/patientSlice";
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

export const addPatient = async (patientData: PatientFormData) => {
  try {
    console.log(patientData);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients`,
      patientData,
      { headers: getAuthHeaders() }
    );

    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to add patient"
    );
  }
};
