import { z } from "zod";

export const labTestStep1Schema = z.object({
  testName: z.string().min(3, "Test name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  department: z.array(z.string()).min(1, "At least one department is required"),
  sampleType: z.array(z.string()).min(1, "At least one sample type is required"),
  healthProblems: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
});

export const labTestStep2Schema = z.object({
  testCost: z.number().min(0, "Test cost cannot be negative"),
  resultEstimate: z.union([
    z.number().min(0, "Result estimate cannot be negative"),
    z.string().min(1, "Result estimate is required"),
  ]),
  availability: z.enum(["Home", "Clinic"], { message: "Availability is required" }),
  vat: z.number().min(0, "VAT cannot be negative"),
  afterCare: z.string().optional(),
});

export const labTestStep3Schema = z.object({
  parameters: z.array(z.string()).optional(),
  guidelines: z.array(z.string()).optional(),
  preProcedure: z.array(z.string()).optional(),
  postProcedure: z.array(z.string()).optional(),
});

export const labTestSchema = labTestStep1Schema.merge(labTestStep2Schema).merge(labTestStep3Schema).extend({
    testStatus: z.boolean(),
    prescription: z.boolean(),
    vatIncluded: z.boolean(),
});

export type LabTestFormData = z.infer<typeof labTestSchema>;
