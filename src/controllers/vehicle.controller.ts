import StatusCodes from "http-status";
import { Request, Response } from "express";

import { db } from "@/db";
import { Vehicle } from "@/entities/Vehicle";

export const listVehicles = async (_req: Request, res: Response) => {
  try {
    const vehicles = await db
      .getRepository(Vehicle)
      .find({ order: { createdAt: "DESC" } });
    return res.status(StatusCodes.OK).json(vehicles);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch vehicles" });
  }
};

export const getVehicle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const vehicle = await db.getRepository(Vehicle).findOne({ where: { id } });
    if (!vehicle) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Vehicle not found" });
    }
    return res.status(StatusCodes.OK).json(vehicle);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch vehicle" });
  }
};

export const createVehicle = async (req: Request, res: Response) => {
  try {
    const vehicle = db.getRepository(Vehicle).create(req.body);
    await db.getRepository(Vehicle).save(vehicle);
    return res.status(StatusCodes.CREATED).json(vehicle);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create vehicle" });
  }
};

export const updateVehicle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const vehicle = await db.getRepository(Vehicle).findOne({ where: { id } });
    if (!vehicle) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Vehicle not found" });
    }
    Object.assign(vehicle, req.body);
    await db.getRepository(Vehicle).save(vehicle);
    return res.status(StatusCodes.OK).json(vehicle);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to update vehicle" });
  }
};

export const deleteVehicle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const vehicle = await db.getRepository(Vehicle).findOne({ where: { id } });
    if (!vehicle) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Vehicle not found" });
    }
    await db.getRepository(Vehicle).delete({ id });
    return res
      .status(StatusCodes.OK)
      .json({ message: "Vehicle deleted successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to delete vehicle" });
  }
};

export const getAvailableVehicles = async (req: Request, res: Response) => {
  try {
    const vehicles = await db
      .getRepository(Vehicle)
      .find({ where: { isAvailable: true } });
    return res.status(StatusCodes.OK).json(vehicles);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch available vehicles" });
  }
};
