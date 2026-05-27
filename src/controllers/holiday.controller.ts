import StatusCodes from "http-status";
import { QueryFailedError } from "typeorm";
import { Request, Response } from "express";

import { db } from "@/db";
import { Holiday } from "@/entities/Holiday";

export const listHolidays = async (_req: Request, res: Response) => {
  try {
    const holidays = await db
      .getRepository(Holiday)
      .find({ order: { date: "ASC" } });
    return res.status(StatusCodes.OK).json(holidays);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch holidays" });
  }
};

export const createHoliday = async (req: Request, res: Response) => {
  try {
    const holiday = db.getRepository(Holiday).create(req.body);
    await db.getRepository(Holiday).save(holiday);
    return res.status(StatusCodes.CREATED).json(holiday);
  } catch (error) {
    if (
      error instanceof QueryFailedError &&
      (error.driverError as { code?: string }).code === "23505"
    ) {
      return res
        .status(StatusCodes.CONFLICT)
        .json({ error: "A holiday already exists for this date" });
    }
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create holiday" });
  }
};

export const deleteHoliday = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const holiday = await db.getRepository(Holiday).findOne({ where: { id } });
    if (!holiday) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Holiday not found" });
    }
    await db.getRepository(Holiday).delete({ id });
    return res
      .status(StatusCodes.OK)
      .json({ message: "Holiday deleted successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to delete holiday" });
  }
};
