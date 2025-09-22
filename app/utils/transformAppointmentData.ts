import {
  Patient,
  SelectedService,
  Doctor,
  TimeSlot,
  ServiceType,
} from "@/app/store/slices/appointmentBookingSlice";

// This file will contain the function to transform appointment data for API submission.

interface AppointmentData {
  patientId: number;
  serviceId: number;
  serviceType: string;
  medicalTeamId?: number; // Made optional for product type
  appointmentDate?: string; // Made optional for product type
  timeSlotId?: number; // Made optional for product type
  appointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";
  remarks: string;
  paymentMethod: "CASH" | "PAY_AT_CLINIC" | "ONLINE";
}

interface TransformAppointmentDataArgs {
  selectedPatient: Patient | null;
  selectedService: SelectedService | null;
  selectedDoctor: Doctor | null;
  appointmentDate: string | null;
  appointmentTime: string | null;
  appointmentType: "New" | "Follow-up" | "Emergency" | null;
  reason: string | null;
  paymentMethod: string;
  availableTimeSlots: TimeSlot[];
}

import { format } from "date-fns";

export const transformAppointmentDataForAPI = (
  args: TransformAppointmentDataArgs
): AppointmentData | null => {
  const {
    selectedPatient,
    selectedService,
    selectedDoctor,
    appointmentDate,
    appointmentTime,
    appointmentType,
    reason,
    paymentMethod,
    availableTimeSlots,
  } = args;

  if (!selectedPatient || !selectedService || !appointmentType) {
    console.error(
      "Missing required appointment data: patient, service, or appointment type."
    );
    return null;
  }

  let timeSlotId: number | undefined;
  let apiAppointmentDate: string | undefined;
  let apiMedicalTeamId: number | undefined;

  if (selectedService.serviceType === ServiceType.PROCEDURE) {
    if (!selectedDoctor || !appointmentDate || !appointmentTime) {
      console.error(
        "Missing required appointment data for procedure: doctor, date, or time."
      );
      return null;
    }

    const foundTimeSlot = availableTimeSlots.find((slot) => {
      const displayTime = `${format(
        new Date(`1970-01-01T${slot.startTime}`),
        "hh:mm a"
      )} - ${format(new Date(`1970-01-01T${slot.endTime}`), "hh:mm a")}`;
      return displayTime === appointmentTime && slot.date === appointmentDate;
    });

    if (!foundTimeSlot) {
      console.error(
        "Could not find a matching time slot for the selected time."
      );
      return null;
    }
    timeSlotId = foundTimeSlot.id;
    apiAppointmentDate = appointmentDate;
    apiMedicalTeamId = selectedDoctor.id;
  } else if (selectedService.serviceType === ServiceType.LAB_TEST) {
    if (!appointmentDate || !appointmentTime) {
      console.error(
        "Missing required appointment data for lab test: date or time."
      );
      return null;
    }

    const foundTimeSlot = availableTimeSlots.find((slot) => {
      const displayTime = `${format(
        new Date(`1970-01-01T${slot.startTime}`),
        "hh:mm a"
      )} - ${format(new Date(`1970-01-01T${slot.endTime}`), "hh:mm a")}`;
      return displayTime === appointmentTime && slot.date === appointmentDate;
    });

    if (!foundTimeSlot) {
      console.error(
        "Could not find a matching time slot for the selected time."
      );
      return null;
    }
    timeSlotId = foundTimeSlot.id;
    apiAppointmentDate = appointmentDate;
    // medicalTeamId remains undefined for LAB_TEST
  }

  // The API expects uppercase values for enums
  let apiAppointmentType: "NEW" | "FOLLOW_UP" | "EMERGENCY";

  if (appointmentType === "Follow-up") {
    apiAppointmentType = "FOLLOW_UP";
  } else if (appointmentType === "New") {
    apiAppointmentType = "NEW";
  } else if (appointmentType === "Emergency") {
    apiAppointmentType = "EMERGENCY";
  } else {
    console.error("Unexpected appointment type:", appointmentType);
    return null;
  }

  // The API expects specific uppercase values for payment method
  const apiPaymentMethod = (
    paymentMethod === "Pay At Clinic"
      ? "PAY_AT_CLINIC"
      : paymentMethod.toUpperCase()
  ) as "CASH" | "PAY_AT_CLINIC" | "ONLINE";

  const transformedData: AppointmentData = {
    patientId: selectedPatient.id,
    serviceId: selectedService.id,
    serviceType: selectedService.serviceType,
    appointmentType: apiAppointmentType,
    remarks: reason || "",
    paymentMethod: apiPaymentMethod,
  };

  if (apiMedicalTeamId !== undefined) {
    transformedData.medicalTeamId = apiMedicalTeamId;
  }
  if (apiAppointmentDate !== undefined) {
    transformedData.appointmentDate = apiAppointmentDate;
  }
  if (timeSlotId !== undefined) {
    transformedData.timeSlotId = timeSlotId;
  }

  return transformedData;
};
