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

router.get("/mine", isAuthenticated, listMyBookings);
router.get("/", isAuthenticated, isAdmin, listAllBookings);
router.post(
  "/",
  isAuthenticated,
  validate(CreateBookingSchema),
  createBooking,
);
router.patch(
  "/:id/cancel",
  isAuthenticated,
  validate(BookingParamsSchema, "params"),
  cancelBooking,
);
router.patch(
  "/:id/approve",
  isAuthenticated,
  isAdmin,
  validate(BookingParamsSchema, "params"),
  approveBooking,
);
router.patch(
  "/:id/reject",
  isAuthenticated,
  isAdmin,
  validate(BookingParamsSchema, "params"),
  rejectBooking,
);

export const bookingRouter = router;
