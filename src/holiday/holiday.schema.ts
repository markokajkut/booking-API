import { z } from "zod";

export const HolidayParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateHolidaySchema = z.object({
  date: z.iso.date(),
  name: z.string().min(1),
});
