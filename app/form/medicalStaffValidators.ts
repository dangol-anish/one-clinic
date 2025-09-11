// types/medicalStaff.ts
import { z } from "zod";

// Base64 file interface
export interface FileWithBase64 {
  name: string;
  type: string;
  size: number;
  base64: string;
  lastModified: number;
}

// Zod schemas for validation
export const basicInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  role: z.enum(["doctor", "nurse"], {
    message: "Role is required",
  }),
  gender: z.enum(["male", "female", "other"], {
    message: "Gender is required",
  }),
  age: z
    .string()
    .min(1, "Age is required")
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) > 0 && Number(val) <= 150,
      {
        message: "Age must be a valid number between 1 and 150",
      }
    ),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  departments: z
    .array(z.string())
    .min(1, "At least one department is required"),
  address: z.string().min(1, "Address is required"),
  profilePhoto: z
    .object({
      name: z.string(),
      type: z.string(),
      size: z.number(),
      base64: z.string(),
      lastModified: z.number(),
    })
    .nullable()
    .optional(),
  purpose: z.string().min(1, "Purpose is required"),
});

export const qualificationsSchema = z.object({
  degrees: z.array(z.string()).min(1, "At least one degree is required"),
  specializations: z
    .array(z.string())
    .min(1, "At least one specialization is required"),
  nmc: z.string().min(1, "NMC number is required"),
  experience: z
    .string()
    .min(1, "Experience is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Experience must be a valid number",
    }),
  patientsServed: z
    .string()
    .min(1, "Number of patients served is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Patients served must be a valid number",
    }),
  department: z.string().min(1, "Department is required"),
  documents: z
    .array(
      z.object({
        name: z.string(),
        type: z.string(),
        size: z.number(),
        base64: z.string(),
        lastModified: z.number(),
      })
    )
    .optional(),
});

export const availabilitySchema = z.object({
  isActive: z.boolean(),
  availability: z.array(
    z.object({
      day: z.string(),
      enabled: z.boolean(),
      slots: z.object({
        morning: z
          .array(
            z.object({
              startTime: z.string(),
              endTime: z.string(),
              maxPatients: z.number().min(1).optional(),
            })
          )
          .optional(),
        afternoon: z
          .array(
            z.object({
              startTime: z.string(),
              endTime: z.string(),
              maxPatients: z.number().min(1).optional(),
            })
          )
          .optional(),
        evening: z
          .array(
            z.object({
              startTime: z.string(),
              endTime: z.string(),
              maxPatients: z.number().min(1).optional(),
            })
          )
          .optional(),
      }),
    })
  ),
  consultationFee: z
    .string()
    .min(1, "Consultation fee is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Consultation fee must be a valid positive number",
    }),
  followUpFee: z
    .string()
    .min(1, "Follow-up fee is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Follow-up fee must be a valid positive number",
    }),
});

export const medicalStaffSchema = z.object({
  basicInfo: basicInfoSchema,
  qualifications: qualificationsSchema,
  availability: availabilitySchema,
});

// TypeScript types
export type BasicInfo = z.infer<typeof basicInfoSchema>;
export type Qualifications = z.infer<typeof qualificationsSchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type MedicalStaffFormData = z.infer<typeof medicalStaffSchema>;
export type Period = "morning" | "afternoon" | "evening";

export interface Slot {
  startTime: string;
  endTime: string;
  maxPatients?: number;
}

export interface DayAvailability {
  day: string;
  enabled: boolean;
  expanded: boolean;
  slots: Record<Period, Slot[]>;
}

export interface StepProps {
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
  isFirstStep: boolean;
}

// RTK Query types
export interface CreateMedicalStaffRequest {
  data: MedicalStaffFormData;
}

export interface MedicalStaffResponse {
  id: string;
  data: MedicalStaffFormData;
  createdAt: string;
  updatedAt: string;
}

// Backend DTO - matches your exact requirements
export interface MedicalStaffDto {
  clinicId: number;
  fullName: string;
  category: "doctor" | "nurse";
  gender?: "male" | "female" | "other";
  age?: number;
  phoneNumber?: string;
  email?: string;
  department?: string;
  address?: string;
  images?: string[];

  degrees?: string;
  specialization?: string;
  nmcNumber?: string;
  experience?: number;
  patientsServed?: number;
  documents?: string[];

  doctorStatus?: boolean;
  appointmentType?: "home-visit" | "in-clinic" | "both";
  consultationFee?: number;
  followUpFee?: number;
  workingDays?: {
    dayOfWeek:
      | "sunday"
      | "monday"
      | "tuesday"
      | "wednesday"
      | "thursday"
      | "friday"
      | "saturday";
    isActive?: "true" | "false";
    timeSlots?: {
      startTime: string;
      endTime: string;
      maxPatients?: number;
    }[];
  }[];
}
