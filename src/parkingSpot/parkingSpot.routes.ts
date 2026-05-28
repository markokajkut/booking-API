import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { ParkingSpotParamsSchema } from "./parkingSpot.schema";
import { CreateParkingSpotSchema } from "./parkingSpot.schema";
import { UpdateParkingSpotSchema } from "./parkingSpot.schema";
import { getParkingSpot } from "@/controllers/parkingSpot.controller";
import { listParkingSpots } from "@/controllers/parkingSpot.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { createParkingSpot } from "@/controllers/parkingSpot.controller";
import { updateParkingSpot } from "@/controllers/parkingSpot.controller";
import { deleteParkingSpot } from "@/controllers/parkingSpot.controller";
import { getAvailableParkingSpots } from "@/controllers/parkingSpot.controller";

const router = Router();

router.get("/", isAuthenticated, listParkingSpots);
router.get("/available", isAuthenticated, getAvailableParkingSpots);
router.get(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(ParkingSpotParamsSchema, "params"),
  getParkingSpot,
);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(CreateParkingSpotSchema),
  createParkingSpot,
);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(ParkingSpotParamsSchema, "params"),
  validate(UpdateParkingSpotSchema),
  updateParkingSpot,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(ParkingSpotParamsSchema, "params"),
  deleteParkingSpot,
);

export const parkingSpotRouter = router;
