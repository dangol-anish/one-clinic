import { z } from "zod";

export const productStep1Schema = z.object({
  productName: z.string().min(3, "Product name must be at least 3 characters"),
  department: z.array(z.string()).min(1, "At least one department is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  images: z.array(z.string()).optional(),
});

export const productStep2Schema = z.object({
  cost: z.number().min(0, "Cost cannot be negative"),
  availableStock: z.number().min(0, "Stock cannot be negative"),
  unitType: z.string().min(1, "Unit type is required"),
  vat: z.number().min(0, "VAT cannot be negative"),
  features: z.array(z.string()).optional(),
});

export const productStep3Schema = z.object({
  keyIngredients: z.array(z.string()).optional(),
  guidelines: z.array(z.string()).optional(),
  preProcedure: z.array(z.string()).optional(),
  postProcedure: z.array(z.string()).optional(),
});

export const productSchema = productStep1Schema.merge(productStep2Schema).merge(productStep3Schema).extend({
    productStatus: z.boolean(),
    prescription: z.boolean(),
    vatIncluded: z.boolean(),
    clinicId: z.string(),
});

export type ProductFormData = z.infer<typeof productSchema>;
