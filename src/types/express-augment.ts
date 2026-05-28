import { AuthUser } from "@/user/user.types";

declare global {
  namespace Express {
    interface Request {
      parsedQuery?: unknown;
      user?: AuthUser;
    }
  }
}

export {};
