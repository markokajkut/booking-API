import { Router } from "express";

import { UserUpdateBodySchema } from "./user.schema";
import { validate } from "@/middlewares/validate.middleware";
import { UserParamsSchema, UserBodySchema } from "./user.schema";
import { updateUser, deleteUser } from "@/controllers/user.controller";
import { isAuthenticated, isAdmin } from "@/middlewares/auth.middleware";
import { listUsers, getUser, createUser } from "@/controllers/user.controller";

const router = Router();

router.get("/", isAuthenticated, isAdmin, listUsers);
router.get(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(UserParamsSchema, "params"),
  getUser,
);
router.post(
  "/",
  isAuthenticated,
  isAdmin,
  validate(UserBodySchema),
  createUser,
);
router.put(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(UserUpdateBodySchema),
  updateUser,
);
router.delete(
  "/:id",
  isAuthenticated,
  isAdmin,
  validate(UserParamsSchema, "params"),
  deleteUser,
);

export const userRouter = router;
