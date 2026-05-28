import { Response } from "express";

import { signJwt } from "./jwt";
import { AuthUser } from "@/user/user.types";
import { ACCESS_TOKEN_EXPIRES_IN_MINUTES } from '@/config/env';
import { REFRESH_TOKEN_EXPIRES_IN_MINUTES } from '@/config/env';

interface Tokens {
  access_token: string;
  refresh_token: string;
}

export const signAccessToken = (user: AuthUser) => {
  const expiresIn = ACCESS_TOKEN_EXPIRES_IN_MINUTES * 60;
  return signJwt(user, { expiresIn });
};

export const signRefreshToken = (user: AuthUser) => {
  const expiresIn = REFRESH_TOKEN_EXPIRES_IN_MINUTES * 60;
  return signJwt(user, { expiresIn });
};

const sameSite = "none";

export const saveTokensToCookies = async (
  res: Response,
  { access_token, refresh_token }: Tokens,
) => {
  res.cookie("access_token", access_token, {
    expires: new Date(Date.now() + ACCESS_TOKEN_EXPIRES_IN_MINUTES * 60 * 1000),
    maxAge: +ACCESS_TOKEN_EXPIRES_IN_MINUTES * 60 * 1000,
    httpOnly: true,
    secure: true,
    sameSite,
  });

  res.cookie("refresh_token", refresh_token, {
    expires: new Date(
      Date.now() + REFRESH_TOKEN_EXPIRES_IN_MINUTES * 60 * 1000,
    ),
    maxAge: +REFRESH_TOKEN_EXPIRES_IN_MINUTES * 60 * 1000,
    httpOnly: true,
    secure: true,
    sameSite,
  });
};
