import axios from "axios";
import {
  CreateMedicalStaffRequest,
  MedicalStaffResponse,
} from "../form/medicalStaffValidators";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/medical-staff`;

export const createMedicalStaff = async (data: CreateMedicalStaffRequest) => {
  try {
    const response = await axios.post<MedicalStaffResponse>(
      `${BASE_URL}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to create staff"
    );
  }
};

export const getDepartments = async (): Promise<string[]> => {
  try {
    const response = await axios.get<{ data: string[] }>(
      `${BASE_URL}/departments`,
      {
        headers: {
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      }
    );
    return response.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch departments"
    );
  }
};

export const createDepartment = async (name: string) => {
  try {
    const response = await axios.post<{ name: string }>(
      `${BASE_URL}/departments`,
      { name },
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to create department"
    );
  }
};
