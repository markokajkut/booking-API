import { ZodType, z } from "zod";
import { NextFunction, Request, Response } from "express";

export const validate =
  (schema: ZodType<any>, property: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[property]);
    if (!result.success) {
      return res
        .status(400)
        .json({ error: z.treeifyError(result.error), source: property });
    }
    if (property === "query") {
      req.parsedQuery = result.data;
    } else {
      req[property] = result.data;
    }
    next();
  };
