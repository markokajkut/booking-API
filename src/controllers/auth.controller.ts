import StatusCodes from "http-status";
import { QueryFailedError } from "typeorm";
import { Request, Response } from "express";

import { db } from "@/db";
import { User } from "@/entities/User";
import { AuthUser } from "@/user/user.types";
import { signRefreshToken } from "@/utils/tokens";
import { hashPassword, verifyPassword } from "@/utils/password";
import { saveTokensToCookies, signAccessToken } from "@/utils/tokens";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const user = db.getRepository(User).create({
      name,
      email,
      password: hashPassword(password),
    });

    await db.getRepository(User).save(user);

    const payload: AuthUser = { id: user.id, name: user.name, role: user.role };
    const access_token = signAccessToken(payload);
    const refresh_token = signRefreshToken(payload);
    await saveTokensToCookies(res, { access_token, refresh_token });

    const { password: _pw, ...safeUser } = user;
    return res
      .status(StatusCodes.CREATED)
      .json({ user: safeUser, access_token });
  } catch (error) {
    if (
      error instanceof QueryFailedError &&
      (error.driverError as { code?: string }).code === "23505"
    ) {
      return res
        .status(StatusCodes.CONFLICT)
        .json({ error: "Email already exists" });
    }
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Registration failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await db
      .getRepository(User)
      .createQueryBuilder("u")
      .addSelect("u.password")
      .where("u.email = :email", { email })
      .andWhere("u.isActive = true")
      .getOne();

    if (!user || !verifyPassword(password, user.password)) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Invalid credentials" });
    }

    const payload: AuthUser = { id: user.id, name: user.name, role: user.role };
    const access_token = signAccessToken(payload);
    const refresh_token = signRefreshToken(payload);
    await saveTokensToCookies(res, { access_token, refresh_token });

    const { password: _pw, ...safeUser } = user;
    return res.status(StatusCodes.OK).json({ user: safeUser, access_token });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Login failed" });
  }
};

export const me = async (req: Request, res: Response) => {
  try {
    const { id } = req.user!;

    const user = await db.getRepository(User).findOne({
      where: { id, isActive: true },
    });

    if (!user)
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });

    const { password: _pw, ...safeUser } = user;
    return res.status(StatusCodes.OK).json({ user: safeUser });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch user" });
  }
};

export const logout = (_req: Request, res: Response) => {
  try {
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");
    return res
      .status(StatusCodes.OK)
      .json({ message: "Logged out successfully" });
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to logout" });
  }
};
