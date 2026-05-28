import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { OfficeEquipmentParamsSchema } from "./officeEquipment.schema";
import { CreateOfficeEquipmentSchema } from "./officeEquipment.schema";
import { UpdateOfficeEquipmentSchema } from "./officeEquipment.schema";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { getOfficeEquipment } from "@/controllers/officeEquipment.controller";
import { listOfficeEquipment } from "@/controllers/officeEquipment.controller";
import { createOfficeEquipment } from "@/controllers/officeEquipment.controller";
import { updateOfficeEquipment } from "@/controllers/officeEquipment.controller";
import { deleteOfficeEquipment } from "@/controllers/officeEquipment.controller";
import { getAvailableOfficeEquipment } from "@/controllers/officeEquipment.controller";

const router = Router();

router.get("/", isAuthenticated, isAdmin, listOfficeEquipment);
router.get("/available", isAuthenticated, getAvailableOfficeEquipment);
router.get(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(OfficeEquipmentParamsSchema, "params"),
  getOfficeEquipment,
);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(CreateOfficeEquipmentSchema),
  createOfficeEquipment,
);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(OfficeEquipmentParamsSchema, "params"),
  validate(UpdateOfficeEquipmentSchema),
  updateOfficeEquipment,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(OfficeEquipmentParamsSchema, "params"),
  deleteOfficeEquipment,
);

export const officeEquipmentRouter = router;
