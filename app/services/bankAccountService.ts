// app/services/bankAccountService.ts
import axios from "axios";
import {
  CreateBankAccountPayload,
  BankAccountResponse,
  ApiResponse,
} from "@/app/types/bankAccount";

// Helper function to get auth headers (reused from clinicService.ts)
const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const createBankAccount = async (
  payload: CreateBankAccountPayload
): Promise<ApiResponse<BankAccountResponse>> => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/bank-accounts`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    console.error("Error in createBankAccount:", err); // Logs full error object
    if (err.response) {
      console.error("Raw backend error response data:", err.response.data); // Logs raw response data
    }
    throw new Error(
      err.response?.data?.data?.message || err.response?.data?.message || err.message || "Failed to create bank account"
    );
  }
};
