import StatusCodes from "http-status";
import { Request, Response } from "express";

import { db } from "@/db";
import { OfficeEquipment } from "@/entities/OfficeEquipment";

export const listOfficeEquipment = async (_req: Request, res: Response) => {
  try {
    const equipment = await db
      .getRepository(OfficeEquipment)
      .find({ order: { createdAt: "DESC" } });
    return res.status(StatusCodes.OK).json(equipment);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch equipment" });
  }
};

export const getOfficeEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const item = await db
      .getRepository(OfficeEquipment)
      .findOne({ where: { id } });
    if (!item) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipment not found" });
    }
    return res.status(StatusCodes.OK).json(item);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch equipment" });
  }
};

export const createOfficeEquipment = async (req: Request, res: Response) => {
  try {
    const item = db.getRepository(OfficeEquipment).create(req.body);
    await db.getRepository(OfficeEquipment).save(item);
    return res.status(StatusCodes.CREATED).json(item);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create equipment" });
  }
};

export const updateOfficeEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const item = await db
      .getRepository(OfficeEquipment)
      .findOne({ where: { id } });
    if (!item) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipment not found" });
    }
    Object.assign(item, req.body);
    await db.getRepository(OfficeEquipment).save(item);
    return res.status(StatusCodes.OK).json(item);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to update equipment" });
  }
};

export const deleteOfficeEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const item = await db
      .getRepository(OfficeEquipment)
      .findOne({ where: { id } });
    if (!item) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipment not found" });
    }
    await db.getRepository(OfficeEquipment).delete({ id });
    return res
      .status(StatusCodes.OK)
      .json({ message: "Equipment deleted successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to delete equipment" });
  }
};

export const getAvailableOfficeEquipment = async (
  req: Request,
  res: Response,
) => {
  try {
    const equipment = await db
      .getRepository(OfficeEquipment)
      .find({ where: { isAvailable: true } });
    return res.status(StatusCodes.OK).json(equipment);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch available equipment" });
  }
};
