import { z } from "zod";

export const managementBasicInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  role: z.enum(["receptionist", "accountant"], {
    message: "Role must be either 'receptionist' or 'accountant'",
  }),
  gender: z.enum(["male", "female", "other"]).optional(),
  age: z
    .string()
    .optional()
    .refine((val) => !val || (!isNaN(Number(val)) && Number(val) > 0), {
      message: "Age must be a positive number",
    }),
  phone: z.string().optional(),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  departments: z.array(z.string()).optional(),
  address: z.string().optional(),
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
});

export const managementAvailabilitySchema = z.object({
  isActive: z.boolean().default(true),
  availability: z
    .array(
      z.object({
        day: z.string(),
        enabled: z.boolean(),
        slots: z.object({
          morning: z
            .array(
              z.object({
                startTime: z.string(),
                endTime: z.string(),
              })
            )
            .optional(),
          afternoon: z
            .array(
              z.object({
                startTime: z.string(),
                endTime: z.string(),
              })
            )
            .optional(),
          evening: z
            .array(
              z.object({
                startTime: z.string(),
                endTime: z.string(),
              })
            )
            .optional(),
        }),
      })
    )
    .optional(),
});

export const managementTeamSchema = z.object({
  basicInfo: managementBasicInfoSchema,
  availability: managementAvailabilitySchema,
});

export type ManagementTeamFormData = z.infer<typeof managementTeamSchema>;
