import axios from "axios";

export interface LoginPayload {
  phoneNumber: string;
  passwordHash: string;
  deviceToken?: string;
  host?: string;
  userAgent?: string;
}

export const loginUser = async (payload: LoginPayload) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/admins/login`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        },
      }
    );
    console.log("Login data", response.data.data.data.clinicName);
    console.log("Login data", response.data.data.data.phoneNumber);
    return response.data.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Login failed"
    );
  }
};
