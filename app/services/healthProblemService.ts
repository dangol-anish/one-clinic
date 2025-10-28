import { toast } from "react-toastify";
import axios from "axios";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/health-problems`;

interface HealthProblem {
  id: number;
  label: string;
  img: string | null;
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

export const getHealthProblems = async (): Promise<HealthProblem[]> => {
  try {
    const response = await axios.get(BASE_URL, { headers: getAuthHeaders() });
    return response.data.data.data;
  } catch (error) {
    console.error("Error fetching health problems:", error);
    toast.error("Could not load health problems.");
    return [];
  }
};

export const addHealthProblem = async (
  problemName: string
): Promise<HealthProblem | null> => {
  try {
    const response = await axios.post(
      BASE_URL,
      { problemName, problemImage: "" },
      { headers: getAuthHeaders() }
    );
    toast.success("New health problem added successfully!");
    return response.data.data;
  } catch (error) {
    console.error("Error adding health problem:", error);
    toast.error("Failed to add new hea lth problem.");
    return null;
  }
};
