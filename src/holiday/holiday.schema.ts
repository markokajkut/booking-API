import { z } from "zod";

export const HolidayParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateHolidaySchema = z.object({
  date: z.iso
    .date()
    .refine((value) => value >= new Date().toISOString().slice(0, 10), {
      message: "Holiday date cannot be in the past",
    }),
  name: z.string().min(1),
});
