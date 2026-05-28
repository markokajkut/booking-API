import { Router } from "express";

import { validate } from "@/middlewares/validate.middleware";
import { MeetingRoomParamsSchema } from "./meetingRoom.schema";
import { CreateMeetingRoomSchema } from "./meetingRoom.schema";
import { UpdateMeetingRoomSchema } from "./meetingRoom.schema";
import { getMeetingRoom } from "@/controllers/meetingRoom.controller";
import { listMeetingRooms } from "@/controllers/meetingRoom.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { createMeetingRoom } from "@/controllers/meetingRoom.controller";
import { updateMeetingRoom } from "@/controllers/meetingRoom.controller";
import { deleteMeetingRoom } from "@/controllers/meetingRoom.controller";
import { getAvailableMeetingRooms } from "@/controllers/meetingRoom.controller";

const router = Router();

router.get("/", isAuthenticated, isAdmin, listMeetingRooms);
router.get("/available", isAuthenticated, getAvailableMeetingRooms);
router.get(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(MeetingRoomParamsSchema, "params"),
  getMeetingRoom,
);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(CreateMeetingRoomSchema),
  createMeetingRoom,
);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(MeetingRoomParamsSchema, "params"),
  validate(UpdateMeetingRoomSchema),
  updateMeetingRoom,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(MeetingRoomParamsSchema, "params"),
  deleteMeetingRoom,
);

export const meetingRoomRouter = router;
