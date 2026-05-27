import { z } from "zod";

export const ParkingSpotParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateParkingSpotSchema = z.object({
  spotNumber: z.number().int().positive(),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});

export const UpdateParkingSpotSchema = z.object({
  spotNumber: z.number().int().positive().optional(),
  isAvailable: z.boolean().optional(),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});
