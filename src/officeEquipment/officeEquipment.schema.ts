import { z } from "zod";

import { OfficeEquipmentType } from "@/entities/OfficeEquipment";

export const OfficeEquipmentParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateOfficeEquipmentSchema = z.object({
  serialNumber: z.string().min(1),
  type: z.enum(OfficeEquipmentType),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});

export const UpdateOfficeEquipmentSchema = z.object({
  serialNumber: z.string().min(1).optional(),
  type: z.enum(OfficeEquipmentType).optional(),
  isAvailable: z.boolean().optional(),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});
