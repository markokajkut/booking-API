import { Router } from "express";

import { UpdateVehicleSchema } from "./vehicle.schema";
import { validate } from "@/middlewares/validate.middleware";
import { deleteVehicle } from "@/controllers/vehicle.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { listVehicles, getVehicle } from "@/controllers/vehicle.controller";
import { VehicleParamsSchema, CreateVehicleSchema } from "./vehicle.schema";
import { createVehicle, updateVehicle } from "@/controllers/vehicle.controller";

const router = Router();

router.get("/", isAuthenticated as any, listVehicles);
router.get(
  "/:id",
  isAuthenticated as any,
  validate(VehicleParamsSchema, "params"),
  getVehicle,
);
router.post(
  "/",
  isAuthenticated as any,
  isAdmin as any,
  validate(CreateVehicleSchema),
  createVehicle,
);
router.put(
  "/:id",
  isAuthenticated as any,
  isAdmin as any,
  validate(VehicleParamsSchema, "params"),
  validate(UpdateVehicleSchema),
  updateVehicle,
);
router.delete(
  "/:id",
  isAuthenticated as any,
  isAdmin as any,
  validate(VehicleParamsSchema, "params"),
  deleteVehicle,
);

export const vehicleRouter = router;
