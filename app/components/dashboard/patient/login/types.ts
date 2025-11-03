import { z } from "zod";

export const FamilyMemberSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  relation: z.string().min(1, "Relation is required"),
  gender: z.string().min(1, "Gender is required"),
  age: z.number().min(1, "Age is required").int("Age must be an integer"),
  bloodGroup: z.string().min(1, "Blood group is required"),
  healthProblems: z.array(z.string()).optional().refine((val) => !val || val.length > 0, {
    message: "Health problems cannot be an empty array if provided",
  }), // Optional as it can be empty
  remarks: z.string().optional().refine((val) => !val || val.trim().length > 0, {
    message: "Remarks cannot be empty if provided",
  }),
});

export const PatientFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  email: z.string().email("Invalid email address").or(z.literal("")).optional(), // Optional, but if present, must be a valid email
  gender: z.string().min(1, "Gender is required"),
  age: z.number().min(1, "Age is required").int("Age must be an integer"),
  remarks: z.string().optional(),
  bloodGroup: z.string().min(1, "Blood group is required"),
  healthProblems: z.array(z.string()).optional(), // Optional as it can be empty
  accountPin: z.string().length(4, "PIN must be 4 digits"),
  familyMembers: z.array(FamilyMemberSchema).optional(), // Optional as it can be empty
});

export type PatientFormData = z.infer<typeof PatientFormSchema>;
export type FamilyMember = z.infer<typeof FamilyMemberSchema>;

export interface HealthProblem {
  id: number;
  label: string;
  img: string | null;
}
