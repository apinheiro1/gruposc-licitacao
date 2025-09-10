import z from "zod";

export const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
});