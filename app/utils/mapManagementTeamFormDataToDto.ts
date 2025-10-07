import { ManagementTeamFormData } from "@/app/form/managementTeamValidators";

// Define the DTO structure expected by the backend API
interface ManagementTeamDto {
  clinicId: number;
  fullName: string;
  role: "receptionist" | "accountant";
  gender?: "male" | "female" | "other";
  age?: number;
  phoneNumber?: string;
  email?: string;
  department?: string[];
  address?: string;
  images?: string[]; // Array of base64 strings for profile image
  status?: "active" | "inactive";
  workingDays?: Array<{
    dayOfWeek: string;
    isActive: boolean;
    timeSlots?: Array<{
      startTime: string;
      endTime: string;
    }>;
  }>;
}

// Helper to clean base64 string - remove data URL prefix if present
const cleanBase64 = (base64String: string): string => {
  if (base64String.includes(",")) {
    return base64String.split(",")[1];
  }
  return base64String;
};

// Helper to convert time to 24-hour format (HH:MM)
const formatTime = (time: string): string => {
  // Assuming time is already in HH:MM format or can be parsed
  // If the form uses AM/PM, this needs more robust parsing
  return time; // For now, assume HH:MM
};

export const mapManagementTeamFormDataToDto = async (
  formData: ManagementTeamFormData,
  clinicId: number
): Promise<ManagementTeamDto> => {
  const { basicInfo, availability } = formData;

  // Handle profile photo (images array)
  let images: string[] = [];
  if (basicInfo?.profilePhoto && basicInfo.profilePhoto.base64) {
    images.push(cleanBase64(basicInfo.profilePhoto.base64));
  }

  // Handle working days - transform the availability data structure
  const workingDays = availability?.availability
    ?.filter((daySchedule) => daySchedule.enabled) // Only enabled days
    .map((daySchedule) => {
      const timeSlots: Array<{ startTime: string; endTime: string }> = [];

      // Add morning slots
      if (daySchedule.slots.morning && daySchedule.slots.morning.length > 0) {
        daySchedule.slots.morning.forEach((slot) => {
          timeSlots.push({
            startTime: formatTime(slot.startTime),
            endTime: formatTime(slot.endTime),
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
            startTime: formatTime(slot.startTime),
            endTime: formatTime(slot.endTime),
          });
        });
      }

      // Add evening slots
      if (daySchedule.slots.evening && daySchedule.slots.evening.length > 0) {
        daySchedule.slots.evening.forEach((slot) => {
          timeSlots.push({
            startTime: formatTime(slot.startTime),
            endTime: formatTime(slot.endTime),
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
        dayOfWeek: daySchedule.day.toLowerCase(), // Convert to lowercase for backend
        isActive: daySchedule.enabled,
        timeSlots: timeSlots.length > 0 ? timeSlots : undefined,
      };
    });

  // Build the DTO object
  const dto: ManagementTeamDto = {
    clinicId: clinicId,
    fullName: basicInfo?.fullName || "",
    role: basicInfo?.role,
    ...(basicInfo?.gender && { gender: basicInfo.gender }),
    ...(basicInfo?.age && { age: parseInt(basicInfo.age, 10) }),
    ...(basicInfo?.phone && { phoneNumber: basicInfo.phone }),
    ...(basicInfo?.email && { email: basicInfo.email }),
    ...(basicInfo?.departments &&
      basicInfo.departments.length > 0 && {
        department: basicInfo.departments,
      }),
    ...(basicInfo?.address && { address: basicInfo.address }),
    ...(images.length > 0 && { images }),
    status: availability?.isActive ? "active" : "inactive", // Map isActive to status
    ...(workingDays && workingDays.length > 0 && { workingDays }),
  };

  return dto;
};
