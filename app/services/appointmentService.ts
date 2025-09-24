import axios from "axios";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const getPatientsByClinic = async (clinicId: number) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/patients/by-clinic/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch patients by clinic"
    );
  }
};

export const getMarketplaceServices = async (clinicId: number) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/marketplace/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch marketplace services"
    );
  }
};

export const getDoctorsByProcedure = async (
  clinicId: number,
  procedureId: number
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/medical-team/${clinicId}/doctors?procedureId=${procedureId}`,
      { headers: getAuthHeaders() }
    );

    console.log(response.data);
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch doctors by procedure"
    );
  }
};

export const getAvailableTimeSlots = async (medicalTeamId: number) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/doctor-schedule/available-slots/${medicalTeamId}`,
      { headers: getAuthHeaders() }
    );

    console.log("TimeSlot", response.data);
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch available time slots"
    );
  }
};

export const getClinicAvailableTimeSlots = async (
  clinicId: number,
  serviceId: number
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/clinic-schedule/available-slots/${clinicId}?serviceId=${serviceId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch clinic available time slots"
    );
  }
};

export const getLabTimeSlots = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/lab-time-slots`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch lab time slots"
    );
  }
};

interface AppointmentData {
  patientId: number;
  serviceId: number;
  serviceType: string;
  medicalTeamId: number;
  appointmentDate: string;
  timeSlotId: number;
  appointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";
  remarks: string;
  paymentMethod: "CASH" | "PAY_AT_CLINIC" | "ONLINE";
}

export const createAppointment = async (appointmentData: AppointmentData) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/appointments`,
      appointmentData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to create appointment"
    );
  }
};

interface LabTestAppointmentData {
  patientId: number;
  serviceId: number;
  serviceType: "LAB_TEST";
  appointmentDate: string;
  timeSlotId: number;
  appointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";
  paymentMethod: "CASH" | "PAY_AT_CLINIC" | "ONLINE";
  remarks?: string;
}

export const createLabTestAppointment = async (
  appointmentData: LabTestAppointmentData
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/appointments/lab-test-with-datetime`,
      appointmentData,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to create lab test appointment"
    );
  }
};

export const getAppointmentsByClinic = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/appointments/clinic/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    console.log("Backend Appointment Data:", response.data);
    return response.data.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch appointments by clinic"
    );
  }
};

export const updateAppointmentDocuments = async (
  appointmentId: string,
  data: DocumentUpdateData
) => {
  try {
    const response = await axios.patch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/appointments/${appointmentId}/documents`,
      data,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to update appointment documents"
    );
  }
};

// Helper function to create authenticated file URL
export const getAuthenticatedFileUrl = (fileUrl: string): string => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  return `${baseUrl}${fileUrl}?token=${token}`;
};

export const getAppointmentDetails = async (
  appointmentId: string,
  clinicId: string
) => {
  try {
    const numericAppointmentId = Number(appointmentId);
    if (isNaN(numericAppointmentId)) {
      throw new Error("Invalid appointmentId provided.");
    }

    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/appointments/${numericAppointmentId}/clinic/${clinicId}/details`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch appointment details"
    );
  }
};
