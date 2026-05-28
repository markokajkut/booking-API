import cors from "cors";
import express from "express";
import StatusCodes from "http-status";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";

import { buildSwaggerSpec } from "./docs";

import { PORT } from "./config/env";
import { initDataSource } from "./db";
import { authRouter } from "./auth/auth.routes";
import { userRouter } from "./user/user.routes";
import { bookingRouter } from "./booking/booking.routes";
import { vehicleRouter } from "./vehicle/vehicle.routes";
import { holidayRouter } from "./holiday/holiday.routes";
import { registerBookingJobs } from "./jobs/booking.jobs";
import { parkingSpotRouter } from "./parkingSpot/parkingSpot.routes";
import { meetingRoomRouter } from "./meetingRoom/meetingRoom.routes";
import { officeEquipmentRouter } from "./officeEquipment/officeEquipment.routes";

export const startApp = async () => {
  const app = express();

  app.use(
    cors({
      credentials: true,
      origin: true,
    }),
  );
  app.use(cookieParser());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/", (_req, res) => {
    res.json({ message: "API is working" });
  });

  await initDataSource();

  const swaggerSpec = await buildSwaggerSpec();
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/docs.json", (_req, res) => res.json(swaggerSpec));

  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/bookings", bookingRouter);
  app.use("/vehicles", vehicleRouter);
  app.use("/parking-spots", parkingSpotRouter);
  app.use("/meeting-rooms", meetingRoomRouter);
  app.use("/equipment", officeEquipmentRouter);
  app.use("/holidays", holidayRouter);

  app.use((_req, res) => {
    res.status(StatusCodes.NOT_FOUND).json({ message: "Endpoint not found" });
  });

  registerBookingJobs();

  app.listen(PORT, () => {
    console.log(`App is available at http://localhost:${PORT}`);
    console.log(`Docs are available at http://localhost:${PORT}/docs`);
  });

  return app;
};
