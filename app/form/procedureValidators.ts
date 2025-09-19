import { z } from "zod";

export const procedureStep1Schema = z.object({
  procedureName: z
    .string()
    .min(3, "Procedure name must be at least 3 characters"),
  department: z.array(z.string()).min(1, "At least one department is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  images: z.array(z.string()).optional(),
});

export const procedureStep2Schema = z.object({
  doctors: z.array(z.number()).min(1, "At least one doctor must be selected"),
  preConsultation: z.boolean().default(false),
});

export const procedureStep3Schema = z.object({
  procedureCost: z.number().min(0, "Procedure cost cannot be negative"),
  estimatedDuration: z.string().min(1, "Estimated duration is required"),
  whatWeOffer: z.array(z.string()).optional(),
});

export const procedureStep4Schema = z.object({
  downtime: z.number().min(0, "Downtime cannot be negative"),
  painLevel: z.string().min(1, "Pain level is required"),
  suppliesUsed: z.array(z.string()).optional(),
  preProcedure: z.array(z.string()).optional(),
  postProcedure: z.array(z.string()).optional(),
  guidelines: z.array(z.string()).optional(),
});

export const procedureSchema = procedureStep1Schema
  .merge(procedureStep2Schema)
  .merge(procedureStep3Schema)
  .merge(procedureStep4Schema);

export type ProcedureFormData = z.infer<typeof procedureSchema>;
