import { z } from "zod";

export const MeetingRoomParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateMeetingRoomSchema = z.object({
  roomNumber: z.number().int().positive(),
  floor: z.number().int().min(0),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});

export const UpdateMeetingRoomSchema = z.object({
  roomNumber: z.number().int().positive().optional(),
  floor: z.number().int().min(0).optional(),
  isAvailable: z.boolean().optional(),
  allowOutsideWorkingHours: z.boolean().optional(),
  allowWeekends: z.boolean().optional(),
});
