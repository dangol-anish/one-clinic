// registerUser.ts
import axios from "axios";
import { RegistrationState } from "../store/slices/registrationSlice";

export const registerUser = async (registrationData: RegistrationState) => {
  try {
    const response = await axios.post("/api/auth/register", registrationData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};
