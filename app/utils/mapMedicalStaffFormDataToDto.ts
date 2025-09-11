import {
  MedicalStaffFormData,
  MedicalStaffDto,
} from "@/app/form/medicalStaffValidators";

// Helper to clean base64 string - remove data URL prefix if present
const cleanBase64 = (base64String: string): string => {
  if (base64String.includes(",")) {
    return base64String.split(",")[1];
  }
  return base64String;
};

// Helper to convert time to 24-hour format (HH:MM)
const formatTimeSlot = (time: string): string => {
  // Handle different input formats
  if (time.includes(":")) {
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours, 10);
    const min = parseInt(minutes, 10);

    // Ensure proper formatting
    return `${hour.toString().padStart(2, "0")}:${min
      .toString()
      .padStart(2, "0")}`;
  }
  return time;
};

// Day mapping helper
const mapDayToBackendFormat = (
  day: string
):
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday" => {
  return day.toLowerCase() as
    | "sunday"
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday";
};

export const mapMedicalStaffFormDataToDto = async (
  formData: MedicalStaffFormData,
  clinicId: number
): Promise<MedicalStaffDto> => {
  const { basicInfo, qualifications, availability } = formData;

  // Handle profile photo (images array)
  let images: string[] = [];
  if (basicInfo?.profilePhoto && basicInfo.profilePhoto.base64) {
    images.push(cleanBase64(basicInfo.profilePhoto.base64));
  }

  // Handle documents
  let documents: string[] = [];
  if (qualifications?.documents && qualifications.documents.length > 0) {
    documents = qualifications.documents.map((doc) => cleanBase64(doc.base64));
  }

  // Handle working days - transform the availability data structure
  const workingDays = availability?.availability
    ?.filter((daySchedule) => daySchedule.enabled) // Only enabled days
    .map((daySchedule) => {
      // Collect all time slots from morning, afternoon, evening
      const timeSlots: {
        startTime: string;
        endTime: string;
        maxPatients?: number;
      }[] = [];

      // Add morning slots
      if (daySchedule.slots.morning && daySchedule.slots.morning.length > 0) {
        daySchedule.slots.morning.forEach((slot) => {
          timeSlots.push({
            startTime: formatTimeSlot(slot.startTime),
            endTime: formatTimeSlot(slot.endTime),
            maxPatients: slot.maxPatients || 5, // Default to 5 if not specified
          });
        });
      }

      // Add afternoon slots
      if (
        daySchedule.slots.afternoon &&
        daySchedule.slots.afternoon.length > 0
      ) {
        daySchedule.slots.afternoon.forEach((slot) => {
          timeSlots.push({
            startTime: formatTimeSlot(slot.startTime),
            endTime: formatTimeSlot(slot.endTime),
            maxPatients: slot.maxPatients || 5,
          });
        });
      }

      // Add evening slots
      if (daySchedule.slots.evening && daySchedule.slots.evening.length > 0) {
        daySchedule.slots.evening.forEach((slot) => {
          timeSlots.push({
            startTime: formatTimeSlot(slot.startTime),
            endTime: formatTimeSlot(slot.endTime),
            maxPatients: slot.maxPatients || 5,
          });
        });
      }

      // Sort time slots by start time
      timeSlots.sort((a, b) => {
        const timeA = a.startTime.split(":").map((n) => parseInt(n, 10));
        const timeB = b.startTime.split(":").map((n) => parseInt(n, 10));

        if (timeA[0] !== timeB[0]) {
          return timeA[0] - timeB[0];
        }
        return timeA[1] - timeB[1];
      });

      return {
        dayOfWeek: mapDayToBackendFormat(daySchedule.day),
        isActive: daySchedule.enabled,
        timeSlots: timeSlots.length > 0 ? timeSlots : undefined,
      };
    });

  // Build the DTO object
  const dto: MedicalStaffDto = {
    // Required fields
    clinicId: clinicId,
    fullName: `${basicInfo?.firstName || ""}`.trim(),
    category: basicInfo?.role as "doctor" | "nurse",

    // Optional basic info fields
    ...(basicInfo?.gender && { gender: basicInfo.gender }),
    ...(basicInfo?.age && { age: parseInt(basicInfo.age, 10) }),
    ...(basicInfo?.phone && { phoneNumber: basicInfo.phone }),
    ...(basicInfo?.email && { email: basicInfo.email }),
    ...(basicInfo?.departments &&
      basicInfo.departments.length > 0 && {
        department: basicInfo.departments[0],
      }),
    ...(basicInfo?.address && { address: basicInfo.address }),
    ...(images.length > 0 && { images }),

    // Optional qualification fields
    ...(qualifications?.degrees &&
      qualifications.degrees.length > 0 && {
        degrees: qualifications.degrees.join(", "),
      }),
    ...(qualifications?.specializations &&
      qualifications.specializations.length > 0 && {
        specialization: qualifications.specializations[0],
      }),
    ...(qualifications?.nmc && { nmcNumber: qualifications.nmc }),
    ...(qualifications?.experience && {
      experience: parseInt(qualifications.experience, 10),
    }),
    ...(qualifications?.patientsServed && {
      patientsServed: parseInt(qualifications.patientsServed, 10),
    }),
    ...(documents.length > 0 && { documents }),

    // Optional availability fields
    ...(availability?.isActive !== undefined && {
      doctorStatus: availability.isActive,
    }),
    appointmentType: "in-clinic", // Default value as per your requirement
    ...(availability?.consultationFee && {
      consultationFee: parseFloat(availability.consultationFee),
    }),
    ...(availability?.followUpFee && {
      followUpFee: parseFloat(availability.followUpFee),
    }),
    ...(workingDays && workingDays.length > 0 && { workingDays }),
  };

  // Log the final DTO for debugging
  console.log("🎯 FINAL DTO TO BE SENT:", JSON.stringify(dto, null, 2));

  return dto;
};
