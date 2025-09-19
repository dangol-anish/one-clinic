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
  medicalTeamId: number;
  appointmentDate: string;
  timeSlotId: number;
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

  if (
    !selectedPatient ||
    !selectedService ||
    !selectedDoctor ||
    !appointmentDate ||
    !appointmentTime ||
    !appointmentType
  ) {
    // Or handle this error more gracefully
    console.error("Missing required appointment data");
    return null;
  }

  // The time in the form is stored as "hh:mm a - hh:mm a"
  // We need to find the corresponding time slot to get its ID
  const timeSlot = availableTimeSlots.find((slot) => {
    const displayTime = `${format(
      new Date(`1970-01-01T${slot.startTime}`),
      "hh:mm a"
    )} - ${format(new Date(`1970-01-01T${slot.endTime}`), "hh:mm a")}`;
    return displayTime === appointmentTime && slot.date === appointmentDate;
  });

  if (!timeSlot) {
    console.error("Could not find a matching time slot for the selected time.");
    return null;
  }

  // The API expects uppercase values for enums
  const apiAppointmentType = appointmentType.toUpperCase() as
    | "NEW"
    | "FOLLOW_UP"
    | "EMERGENCY";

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
    medicalTeamId: selectedDoctor.id,
    appointmentDate: appointmentDate,
    timeSlotId: timeSlot.scheduleId,
    appointmentType: apiAppointmentType,
    remarks: reason || "",
    paymentMethod: apiPaymentMethod,
  };

  return transformedData;
};
