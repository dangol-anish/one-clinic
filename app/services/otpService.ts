// otpService.ts
import axios from "axios";

interface SendOTPProps {
  identity: string;
  purpose: "Register" | "ResetPassword";
}

interface VerifyOTPProps {
  identity: string;
  otp: string;
  token: string;
  purpose: "Register" | "ResetPassword";
}

export const sendOTPService = async ({ identity, purpose }: SendOTPProps) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/otp/send`,
      { identity, purpose },
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY, // optional if your API uses a key
        },
      }
    );

    return response.data; // expected: { token }
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          JSON.stringify(error.response?.data) ||
          error.message ||
          "Failed to send OTP. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};

export const verifyOTPService = async ({
  identity,
  otp,
  token,
  purpose,
}: VerifyOTPProps) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/otp/verify`,
      { identity, otp, token, purpose },
      {
        headers: {
          "Content-Type": "application/json",
          "Api-Key": process.env.NEXT_PUBLIC_API_KEY, // optional if your API uses a key
        },
      }
    );

    return response.data; // expected: { token }
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
          JSON.stringify(error.response?.data) ||
          error.message ||
          "Failed to verify OTP. Please try again."
      );
    }
    throw new Error("An unexpected error occurred. Please try again.");
  }
};
