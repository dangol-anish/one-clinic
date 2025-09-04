// validators.ts
import { z } from "zod";

// File validation helper
const fileSchema = z
  .any()
  .refine((files) => files?.length > 0, "Please select a logo image")
  .refine(
    (files) => files?.[0]?.size <= 5000000, // 5MB
    "File size must be less than 5MB"
  )
  .refine(
    (files) =>
      ["image/jpeg", "image/png", "image/webp"].includes(files?.[0]?.type),
    "Only JPEG, PNG, and WebP images are supported"
  );

// Step 1: Role Selection
export const roleSchema = z.object({
  role: z
    .string()
    .min(1, "Please select your role")
    .refine(
      (role) =>
        [
          "I am a Clinic Owner",
          "I am a Medical Staff",
          "I am a Receptionist",
        ].includes(role),
      "Invalid role selection"
    ),
});

// Step 2: Profile Setup
export const profileSchema = z.object({
  photo: fileSchema,
  clinicName: z
    .string()
    .min(2, "Clinic name must be at least 2 characters")
    .max(100, "Clinic name must be at most 100 characters")
    .regex(
      /^[a-zA-Z0-9\s&.-]+$/,
      "Clinic name can only contain letters, numbers, spaces, &, ., and -"
    ),
  clinicContact: z
    .string()
    .min(10, "Contact number must be at least 10 digits")
    .max(15, "Contact number must be at most 15 digits")
    .regex(/^\+?[0-9\s-()]+$/, "Invalid contact number format"),
  address: z
    .string()
    .min(10, "Address must be at least 10 characters")
    .max(200, "Address must be at most 200 characters"),
});

// Step 3: Clinic Type
export const clinicTypeSchema = z.object({
  clinicType: z
    .array(z.string())
    .min(1, "Please select at least one clinic type")
    .max(5, "You can select at most 5 clinic types")
    .refine(
      (types) =>
        types.every((type) =>
          [
            "Dental",
            "Gynecology",
            "Cardiology",
            "Pediatrics",
            "ENT",
            "Orthopedics",
            "Dermatology",
            "Neurology",
            "Oncology",
            "Psychiatry",
            "General",
            "Urology",
          ].includes(type)
        ),
      "Invalid clinic type selection"
    ),
});

// Step 4: Domain Setup
export const domainSchema = z.object({
  domainOption: z
    .string()
    .min(1, "Please select a domain option")
    .refine(
      (option) =>
        [
          "I have my own domain",
          "I want to register domain",
          "I want to use sub-domain",
        ].includes(option),
      "Invalid domain option"
    ),
  preferredDomain: z
    .string()
    .min(1, "Preferred domain is required")
    .max(100, "Domain name must be at most 100 characters")
    .regex(
      /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z]{2,})*$/,
      "Invalid domain format (e.g., example.com or subdomain.example.com)"
    )
    .refine(
      (domain) => !domain.includes(".."),
      "Domain cannot contain consecutive dots"
    ),
});

// Step 5: Personalization
export const personalizationSchema = z
  .object({
    appointmentExpectation: z
      .string()
      .min(1, "Please select appointment expectation")
      .refine(
        (option) => ["1-25", "25-50", "50-100", "100+"].includes(option),
        "Invalid appointment expectation"
      ),
    primaryColor: z
      .string()
      .min(1, "Primary color is required")
      .regex(
        /^#[0-9A-Fa-f]{6}$/,
        "Primary color must be a valid hex color (e.g., #FF5733)"
      ),
    secondaryColor: z
      .string()
      .min(1, "Secondary color is required")
      .regex(
        /^#[0-9A-Fa-f]{6}$/,
        "Secondary color must be a valid hex color (e.g., #33FF57)"
      ),
  })
  .refine((data) => data.secondaryColor !== data.primaryColor, {
    message: "Secondary color must be different from primary color",
    path: ["secondaryColor"],
  });

// Step 6: Plan Selection
export const planSchema = z.object({
  plan: z
    .string()
    .min(1, "Please select a plan")
    .refine(
      (plan) => ["Basic Plan", "Standard Plan", "Premium Plan"].includes(plan),
      "Invalid plan selection"
    ),
});

// Combined schema for all steps
export const fullFormSchema = roleSchema
  .merge(profileSchema)
  .merge(clinicTypeSchema)
  .merge(domainSchema)
  .merge(personalizationSchema)
  .merge(planSchema);

// Individual step validation schemas
export const stepSchemas = {
  1: roleSchema,
  2: profileSchema,
  3: clinicTypeSchema,
  4: domainSchema,
  5: personalizationSchema,
  6: planSchema,
} as const;

// Type definitions for TypeScript
export type RoleFormData = z.infer<typeof roleSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
export type ClinicTypeFormData = z.infer<typeof clinicTypeSchema>;
export type DomainFormData = z.infer<typeof domainSchema>;
export type PersonalizationFormData = z.infer<typeof personalizationSchema>;
export type PlanFormData = z.infer<typeof planSchema>;
export type FullFormData = z.infer<typeof fullFormSchema>;

// Validation helper function
export const validateStep = (stepNumber: number, data: any) => {
  const schema = stepSchemas[stepNumber as keyof typeof stepSchemas];
  if (!schema) {
    throw new Error(`Invalid step number: ${stepNumber}`);
  }

  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { errors: error.flatten() };
    }
    throw error;
  }
};

// Custom validation for color contrast (optional enhancement)
export const validateColorContrast = (
  primaryColor: string,
  secondaryColor: string
): boolean => {
  // Convert hex to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  // Calculate relative luminance
  const getLuminance = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb;
    const [rs, gs, bs] = [r, g, b].map((c) => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const primary = hexToRgb(primaryColor);
  const secondary = hexToRgb(secondaryColor);

  if (!primary || !secondary) return false;

  const primaryLum = getLuminance(primary);
  const secondaryLum = getLuminance(secondary);

  const contrast =
    (Math.max(primaryLum, secondaryLum) + 0.05) /
    (Math.min(primaryLum, secondaryLum) + 0.05);

  return contrast >= 3.0; // WCAG AA standard for large text
};
