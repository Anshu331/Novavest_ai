import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const profileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  notifications: z
    .object({
      email: z.boolean().optional(),
      push: z.boolean().optional(),
      aiSignals: z.boolean().optional(),
    })
    .optional(),
  aiPreferences: z
    .object({
      riskTolerance: z.number().min(1).max(10).optional(),
      signalFrequency: z.number().min(1).max(10).optional(),
    })
    .optional(),
});
