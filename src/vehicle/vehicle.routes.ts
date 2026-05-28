import { Router } from "express";

import { UpdateVehicleSchema } from "./vehicle.schema";
import { validate } from "@/middlewares/validate.middleware";
import { deleteVehicle } from "@/controllers/vehicle.controller";
import { getAvailableVehicles } from "@/controllers/vehicle.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { listVehicles, getVehicle } from "@/controllers/vehicle.controller";
import { VehicleParamsSchema, CreateVehicleSchema } from "./vehicle.schema";
import { createVehicle, updateVehicle } from "@/controllers/vehicle.controller";

const router = Router();

router.get("/", isAuthenticated, isAdmin, listVehicles);
router.get("/available", isAuthenticated, getAvailableVehicles);
router.get(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(VehicleParamsSchema, "params"),
  getVehicle,
);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(CreateVehicleSchema),
  createVehicle,
);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(VehicleParamsSchema, "params"),
  validate(UpdateVehicleSchema),
  updateVehicle,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(VehicleParamsSchema, "params"),
  deleteVehicle,
);

export const vehicleRouter = router;
