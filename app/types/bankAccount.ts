// app/types/bankAccount.ts

export interface CreateBankAccountPayload {
  bankName: string;
  accountNumber: string;
  holderName: string;
  branchAddress: string;
  clinicId: number;
  qrImage?: string; // Base64 encoded string
}

export interface BankAccountResponse {
  id: number;
  bankName: string;
  accountNumber: string;
  holderName: string;
  branchAddress: string;
  clinicId: number;
  qrImage?: string; // URL to the image
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
