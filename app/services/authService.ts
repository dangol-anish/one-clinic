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
  console.log("Raw Axios success response:", response);
  return response.data;
};
