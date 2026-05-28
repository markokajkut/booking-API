import StatusCodes from "http-status";
import { Request, Response } from "express";

import { db } from "@/db";
import { MeetingRoom } from "@/entities/MeetingRoom";

export const listMeetingRooms = async (_req: Request, res: Response) => {
  try {
    const rooms = await db
      .getRepository(MeetingRoom)
      .find({ order: { roomNumber: "ASC" } });
    return res.status(StatusCodes.OK).json(rooms);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch meeting rooms" });
  }
};

export const getMeetingRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const room = await db.getRepository(MeetingRoom).findOne({ where: { id } });
    if (!room) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Meeting room not found" });
    }
    return res.status(StatusCodes.OK).json(room);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch meeting room" });
  }
};

export const createMeetingRoom = async (req: Request, res: Response) => {
  try {
    const room = db.getRepository(MeetingRoom).create(req.body);
    await db.getRepository(MeetingRoom).save(room);
    return res.status(StatusCodes.CREATED).json(room);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create meeting room" });
  }
};

export const updateMeetingRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const room = await db.getRepository(MeetingRoom).findOne({ where: { id } });
    if (!room) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Meeting room not found" });
    }
    Object.assign(room, req.body);
    await db.getRepository(MeetingRoom).save(room);
    return res.status(StatusCodes.OK).json(room);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to update meeting room" });
  }
};

export const deleteMeetingRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const room = await db.getRepository(MeetingRoom).findOne({ where: { id } });
    if (!room) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Meeting room not found" });
    }
    await db.getRepository(MeetingRoom).delete({ id });
    return res
      .status(StatusCodes.OK)
      .json({ message: "Meeting room deleted successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to delete meeting room" });
  }
};

export const getAvailableMeetingRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await db
      .getRepository(MeetingRoom)
      .find({ where: { isAvailable: true } });
    return res.status(StatusCodes.OK).json(rooms);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch available meeting rooms" });
  }
};
