// validators.ts
import { z } from "zod";

// Step 1: Basic Info
export const basicInfoSchema = z.object({
  phoneNumber: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be at most 15 digits")
    .regex(/^\d+$/, "Phone number must contain only numbers")
    .refine(
      (phone) =>
        phone.startsWith("98") ||
        phone.startsWith("97") ||
        phone.startsWith("96"),
      {
        message: "Phone number must start with 98, 97, or 96",
      }
    ),
  email: z.string().email("Invalid email address"),
  clinicName: z
    .string()
    .min(2, "Clinic name must be at least 2 characters")
    .max(50, "Clinic name must be at most 50 characters"),
});

// Step 3: Passwords
export const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must be at most 128 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be at most 15 digits")
    .regex(/^\d+$/, "Phone number must contain only numbers"),
  passwordHash: z.string().min(1, "Password is required"),
});
