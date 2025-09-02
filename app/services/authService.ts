// registerUser.ts
import axios from "axios";
import { RegistrationState } from "../store/slices/registrationSlice";

export const registerUser = async (registrationData: RegistrationState) => {
  console.log("Registration data:", registrationData); // log data being sent
  try {
    const response = await axios.post("/api/admin", registrationData);
    console.log("Registration success response:", response.data); // log success response
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Full Axios error response:", error.response); // log full response
      throw new Error(
        error.response?.data?.message ||
          JSON.stringify(error.response?.data) ||
          error.message ||
          "Registration failed. Please try again."
      );
    }
    console.error("Unexpected error:", error);
    throw new Error("An unexpected error occurred. Please try again.");
  }
};
