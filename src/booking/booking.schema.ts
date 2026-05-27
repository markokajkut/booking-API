import { z } from "zod";

import { BookingStatus } from "@/entities/Booking";

export const ResourceTypeSchema = z.enum([
  "vehicle",
  "parkingSpot",
  "meetingRoom",
  "equipment",
]);

export const BookingParamsSchema = z.object({
  id: z.uuid(),
});

export const CreateBookingSchema = z.object({
  resourceType: ResourceTypeSchema,
  resourceId: z.uuid(),
  startTime: z.iso.datetime(),
  endTime: z.iso.datetime(),
});

export const UpdateBookingStatusSchema = z.object({
  status: z.enum(BookingStatus),
});
