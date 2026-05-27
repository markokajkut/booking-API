import { z } from "zod";

import { Role } from "@/entities/User";

export const UserParamsSchema = z.object({
  id: z.uuid(),
});

export const UserBodySchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
  role: z.enum(Role).optional(),
});

export const UserUpdateBodySchema = z.object({
  name: z.string().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
  role: z.enum(Role).optional(),
  isActive: z.boolean().optional(),
});
