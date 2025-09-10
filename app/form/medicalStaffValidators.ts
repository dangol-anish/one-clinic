// types/medicalStaff.ts
import { z } from "zod";

// Zod schemas for validation
export const basicInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  role: z.enum(["doctor", "nurse"], {
    message: "Role is required",
  }),
  gender: z.enum(["male", "female", "other"], {
    message: "Gender is required",
  }),
  age: z.string().min(1, "Age is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  departments: z
    .array(z.string())
    .min(1, "At least one department is required"),
  address: z.string().min(1, "Address is required"),
  profilePhoto: z.any().optional(),
  purpose: z.string().min(1, "Purpose is required"),
});

export const qualificationsSchema = z.object({
  degrees: z.array(z.string()).min(1, "At least one degree is required"),
  specializations: z
    .array(z.string())
    .min(1, "At least one specialization is required"),
  nmc: z.string().min(1, "NMC number is required"),
  experience: z.string().min(1, "Experience is required"),
  patientsServed: z.string().min(1, "Number of patients served is required"),
  department: z.string().min(1, "Department is required"),
  documents: z.any().optional(),
});

export const availabilitySchema = z.object({
  isActive: z.boolean(),
  availability: z.record(
    z.string(), // key type (day names)
    z.object({
      enabled: z.boolean(),
      slots: z.object({
        morning: z.array(z.string()),
        afternoon: z.array(z.string()),
        evening: z.array(z.string()),
      }),
    })
  ),
  consultationFee: z.string().min(1, "Consultation fee is required"),
  followUpFee: z.string().min(1, "Follow-up fee is required"),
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
  label: string;
  selected: boolean;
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
