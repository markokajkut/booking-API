import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { deleteHoliday } from "@/controllers/holiday.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { HolidayParamsSchema, CreateHolidaySchema } from "./holiday.schema";
import { listHolidays, createHoliday } from "@/controllers/holiday.controller";

const router = Router();

router.get("/", isAuthenticated as any, listHolidays);
router.post(
  "/",
  isAuthenticated as any,
  isAdmin as any,
  validate(CreateHolidaySchema),
  createHoliday,
);
router.delete(
  "/:id",
  isAuthenticated as any,
  isAdmin as any,
  validate(HolidayParamsSchema, "params"),
  deleteHoliday,
);

export const holidayRouter = router;
