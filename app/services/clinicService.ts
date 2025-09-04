import axios from "axios";

// Types matching your backend exactly
export interface ClinicOnboardingPayload {
  clinicAdminType: "clinic_owner" | "medical_staff" | "receptionist";
  clinicLogo?: string;
  clinicAddress?: string;
  clinicType:
    | "dental"
    | "gynecology_obstetrics"
    | "neurology"
    | "orthopedic"
    | "ophthalmology"
    | "dermatology"
    | "gastroenterology"
    | "fertility_ivf"
    | "homeopathy"
    | "cardiology"
    | "ent_clinics"
    | "other";
  domainOption?: "have_domain" | "register_domain" | "use_subdomain";
  domainName?: string;
  preferredDomainName?: string;
  subdomainName?: string;
  expectedAppointments?: string;
  themePrimaryColor?: string;
  themeSecondaryColor?: string;
  planType?: "free_trial" | "premium" | "custom";
  customPlanDoctors?: number;
  customPlanStaff?: number;
  customPlanStorage?: number;
  customPlanPrice?: number;
}

export interface ClinicUpdatePayload {
  clinicAdminType?: "clinic_owner" | "medical_staff" | "receptionist";
  clinicLogo?: string;
  clinicAddress?: string;
  clinicType?:
    | "dental"
    | "gynecology_obstetrics"
    | "neurology"
    | "orthopedic"
    | "ophthalmology"
    | "dermatology"
    | "gastroenterology"
    | "fertility_ivf"
    | "homeopathy"
    | "cardiology"
    | "ent_clinics"
    | "other";
  domainOption?: "have_domain" | "register_domain" | "use_subdomain";
  domainName?: string;
  preferredDomainName?: string;
  subdomainName?: string;
  expectedAppointments?: string;
  themePrimaryColor?: string;
  themeSecondaryColor?: string;
  planType?: "free_trial" | "premium" | "custom";
  customPlanDoctors?: number;
  customPlanStaff?: number;
  customPlanStorage?: number;
  customPlanPrice?: number;
}

export interface ClinicData {
  id: number;
  adminId: number;
  clinicAdminType: string;
  clinicLogo?: string;
  clinicAddress?: string;
  clinicType: string;
  domainOption?: string;
  domainName?: string;
  preferredDomainName?: string;
  subdomainName?: string;
  expectedAppointments?: string;
  themePrimaryColor?: string;
  themeSecondaryColor?: string;
  planType?: string;
  customPlanDoctors?: number;
  customPlanStaff?: number;
  customPlanStorage?: number;
  customPlanPrice?: number;
  createdAt: string;
  updatedAt: string;
  // Add the missing fields
  clinicName?: string;
  email?: string;
  phoneCode?: string;
  phoneNumber?: string;
  deviceTokens?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

// API Functions
export const createOrUpdateClinic = async (
  payload: ClinicOnboardingPayload
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/clinics/onboard`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Clinic onboarding failed"
    );
  }
};

export const getMyClinic = async (): Promise<ApiResponse<ClinicData>> => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/clinics/my-clinic`,
      { headers: getAuthHeaders() }
    );
    console.log("API Response in getMyClinic:", response.data);
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch clinic"
    );
  }
};

export const updateClinic = async (payload: ClinicUpdatePayload) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/clinics/update`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Clinic update failed"
    );
  }
};

export const getAllClinics = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/clinics`,
      { headers: getAuthHeaders() }
    );
    return response.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message || err.message || "Failed to fetch clinics"
    );
  }
};
