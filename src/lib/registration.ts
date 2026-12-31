import { z } from "zod";

export const nameSchema = z.string().trim().min(1).max(200);
export const ageSchema = z.number().int().min(1).max(150);
export const industrySchema = z.string().trim().min(1).max(120);
export const learningReasonSchema = z.string().trim().min(1).max(1000);

export const registrationFields = {
  age: { type: "number", required: true, returned: false, validator: { input: ageSchema } },
  industry: { type: "string", required: true, returned: false, validator: { input: industrySchema } },
  learningReason: { type: "string", required: false, returned: false, validator: { input: learningReasonSchema } },
} as const;
