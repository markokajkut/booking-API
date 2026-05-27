import StatusCodes from "http-status";
import { NextFunction, Request, Response } from "express";

import { db } from "@/db";
import { verifyJwt } from "@/utils/jwt";
import { AuthUser } from "@/user/user.types";
import { Role, User } from "@/entities/User";
import { signRefreshToken } from "@/utils/tokens";
import { saveTokensToCookies, signAccessToken } from "@/utils/tokens";

export interface RequestWithUser extends Request {
  user: AuthUser;
}

export const isAuthenticated = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  const { access_token: accessToken = "", refresh_token: refreshToken = "" } =
    req.cookies;

  try {
    const decoded = verifyJwt(accessToken);
    const { iat, exp, ...user } = decoded as AuthUser & {
      iat: number;
      exp: number;
    };

    req.user = user;
    return next();
  } catch (err) {
    try {
      const authUser = verifyJwt<AuthUser>(refreshToken);

      const user = await db.getRepository(User).findOne({
        where: { id: authUser?.id, isActive: true },
      });

      if (!user)
        return res
          .status(StatusCodes.NOT_FOUND)
          .send("Requested user not found!");

      const payload: AuthUser = { ...user, role: Role.ADMIN };

      const access_token = signAccessToken(payload);
      const refresh_token = signRefreshToken(payload);

      saveTokensToCookies(res, { access_token, refresh_token });

      req.user = payload;
      return next();
    } catch (error) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .send("Authentication failed. Please login.");
    }
  }
};

export const isAdmin = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (req.user.role === Role.USER) {
      return res.status(403).json({ error: "Admin access required" });
    }
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }
};
