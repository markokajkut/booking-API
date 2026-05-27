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

const router = Router();

router.get("/", isAuthenticated as any, listMeetingRooms);
router.get(
  "/:id",
  isAuthenticated as any,
  validate(MeetingRoomParamsSchema, "params"),
  getMeetingRoom,
);
router.post(
  "/",
  isAuthenticated as any,
  isAdmin as any,
  validate(CreateMeetingRoomSchema),
  createMeetingRoom,
);
router.put(
  "/:id",
  isAuthenticated as any,
  isAdmin as any,
  validate(MeetingRoomParamsSchema, "params"),
  validate(UpdateMeetingRoomSchema),
  updateMeetingRoom,
);
router.delete(
  "/:id",
  isAuthenticated as any,
  isAdmin as any,
  validate(MeetingRoomParamsSchema, "params"),
  deleteMeetingRoom,
);

export const meetingRoomRouter = router;
