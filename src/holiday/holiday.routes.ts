import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { deleteHoliday } from "@/controllers/holiday.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { HolidayParamsSchema, CreateHolidaySchema } from "./holiday.schema";
import { listHolidays, createHoliday } from "@/controllers/holiday.controller";

const router = Router();

router.get("/", isAuthenticated, listHolidays);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(CreateHolidaySchema),
  createHoliday,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(HolidayParamsSchema, "params"),
  deleteHoliday,
);

export const holidayRouter = router;
