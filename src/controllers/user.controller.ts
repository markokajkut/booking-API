import StatusCodes from "http-status";
import { QueryFailedError } from "typeorm";
import { Request, Response } from "express";
import { randomBytes, scryptSync } from "crypto";

import { db } from "@/db";
import { User } from "@/entities/User";

const hashPassword = (password: string) => {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

export const listUsers = async (_req: Request, res: Response) => {
  try {
    const users = await db
      .getRepository(User)
      .find({ order: { createdAt: "DESC" } });
    return res.status(StatusCodes.OK).json(users);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch users" });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    const user = await db.getRepository(User).findOne({ where: { id } });
    if (!user) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });
    }

    return res.status(StatusCodes.OK).json(user);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch user" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await db.getRepository(User).create({
      name,
      email,
      password: hashPassword(password),
      role,
    });

    await db
      .getRepository(User)
      .save(user)
      .catch((error) => {
        if (
          error instanceof QueryFailedError &&
          (error.driverError as { code?: string }).code === "23505"
        ) {
          return res
            .status(StatusCodes.CONFLICT)
            .json({ error: "Email already exists" });
        }
        throw error;
      });
    return res.status(StatusCodes.CREATED).json(user);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create user" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    const user = await db.getRepository(User).findOne({ where: { id } });
    if (!user) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });
    }

    const { name, email, password, role, isActive } = req.body;

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (password !== undefined) user.password = hashPassword(password);
    if (role !== undefined) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;

    await db
      .getRepository(User)
      .save(user)
      .catch((error) => {
        if (
          error instanceof QueryFailedError &&
          (error.driverError as { code?: string }).code === "23505"
        ) {
          return res
            .status(StatusCodes.CONFLICT)
            .json({ error: "Email already exists" });
        }
        throw error;
      });
    return res.status(StatusCodes.OK).json(user);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to update user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };

  const user = await db.getRepository(User).findOne({ where: { id } });
  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
  }

  await db.getRepository(User).delete({ id });

  return res
    .status(StatusCodes.OK)
    .json({ message: "User deleted successfully" });
};
