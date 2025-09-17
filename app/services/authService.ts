// registerUser.ts
import axios from "axios";
import { RegistrationState } from "../store/slices/registrationSlice";

export const registerUser = async (registrationData: RegistrationState) => {
  const { clinicName, email, phoneCode, phoneNumber, passwordHash } =
    registrationData;
  const payload = {
    clinicName,
    email,
    phoneCode,
    phoneNumber,
    passwordHash,
  };
  console.log("Registration data:", payload); // log data being sent
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/admins`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          // comment api key
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY, // <-- Add your actual API key
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          JSON.stringify(error.response?.data) ||
          error.message ||
          "Registration failed. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};
