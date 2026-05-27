import { z } from "zod";

export const VehicleParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateVehicleSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  yearOfManufacture: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  color: z.string().min(1),
  registrationNumber: z.string().min(1),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});

export const UpdateVehicleSchema = z.object({
  make: z.string().min(1).optional(),
  model: z.string().min(1).optional(),
  yearOfManufacture: z.number().int().min(1900).max(new Date().getFullYear() + 1).optional(),
  color: z.string().min(1).optional(),
  registrationNumber: z.string().min(1).optional(),
  isAvailable: z.boolean().optional(),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});
