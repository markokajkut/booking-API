import StatusCodes from "http-status";
import { Request, Response } from "express";

import { db } from "@/db";
import { ParkingSpot } from "@/entities/ParkingSpot";

export const listParkingSpots = async (_req: Request, res: Response) => {
  try {
    const spots = await db
      .getRepository(ParkingSpot)
      .find({ order: { spotNumber: "ASC" } });
    return res.status(StatusCodes.OK).json(spots);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch parking spots" });
  }
};

export const getParkingSpot = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const spot = await db.getRepository(ParkingSpot).findOne({ where: { id } });
    if (!spot) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Parking spot not found" });
    }
    return res.status(StatusCodes.OK).json(spot);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch parking spot" });
  }
};

export const createParkingSpot = async (req: Request, res: Response) => {
  try {
    const spot = db.getRepository(ParkingSpot).create(req.body);
    await db.getRepository(ParkingSpot).save(spot);
    return res.status(StatusCodes.CREATED).json(spot);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create parking spot" });
  }
};

export const updateParkingSpot = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const spot = await db.getRepository(ParkingSpot).findOne({ where: { id } });
    if (!spot) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Parking spot not found" });
    }
    Object.assign(spot, req.body);
    await db.getRepository(ParkingSpot).save(spot);
    return res.status(StatusCodes.OK).json(spot);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to update parking spot" });
  }
};

export const deleteParkingSpot = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const spot = await db.getRepository(ParkingSpot).findOne({ where: { id } });
    if (!spot) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Parking spot not found" });
    }
    await db.getRepository(ParkingSpot).delete({ id });
    return res
      .status(StatusCodes.OK)
      .json({ message: "Parking spot deleted successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to delete parking spot" });
  }
};

export const getAvailableParkingSpots = async (req: Request, res: Response) => {
  try {
    const spots = await db
      .getRepository(ParkingSpot)
      .find({ where: { isAvailable: true } });
    return res.status(StatusCodes.OK).json(spots);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch available parking spots" });
  }
};
