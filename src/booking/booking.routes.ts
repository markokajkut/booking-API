import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { rejectBooking } from "@/controllers/booking.controller";
import { listMyBookings } from "@/controllers/booking.controller";
import { approveBooking } from "@/controllers/booking.controller";
import { listAllBookings } from "@/controllers/booking.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { BookingParamsSchema, CreateBookingSchema } from "./booking.schema";
import { createBooking, cancelBooking } from "@/controllers/booking.controller";

const router = Router();

router.get("/mine", isAuthenticated as any, listMyBookings as any);
router.get("/", isAuthenticated as any, isAdmin as any, listAllBookings as any);
router.post(
  "/",
  isAuthenticated as any,
  validate(CreateBookingSchema),
  createBooking as any,
);
router.patch(
  "/:id/cancel",
  isAuthenticated as any,
  validate(BookingParamsSchema, "params"),
  cancelBooking as any,
);
router.patch(
  "/:id/approve",
  isAuthenticated as any,
  isAdmin as any,
  validate(BookingParamsSchema, "params"),
  approveBooking as any,
);
router.patch(
  "/:id/reject",
  isAuthenticated as any,
  isAdmin as any,
  validate(BookingParamsSchema, "params"),
  rejectBooking as any,
);

export const bookingRouter = router;
