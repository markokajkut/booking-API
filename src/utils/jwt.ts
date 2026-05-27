import jwt, { JwtPayload } from "jsonwebtoken";

import { JWT_SECRET, ACCESS_TOKEN_EXPIRES_IN_MINUTES } from "@/config/env";

export const signJwt = (
  data: Record<string, any>,
  options: jwt.SignOptions = {},
) => {
  return jwt.sign(data, JWT_SECRET, {
    expiresIn: `${ACCESS_TOKEN_EXPIRES_IN_MINUTES}m`,
    ...options,
  });
};

export const verifyJwt = <JwtPayload>(token: string) => {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
};
