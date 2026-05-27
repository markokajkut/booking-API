import { Router } from "express";

import { UserUpdateBodySchema } from "./user.schema";
import { validate } from "@/middlewares/validate.middleware";
import { UserParamsSchema, UserBodySchema } from "./user.schema";
import { updateUser, deleteUser } from "@/controllers/user.controller";
import { listUsers, getUser, createUser } from "@/controllers/user.controller";

const router = Router();

router.get("/", listUsers);
router.get("/:id", validate(UserParamsSchema, "params"), getUser);
router.post("/", validate(UserBodySchema), createUser);
router.put("/:id", validate(UserUpdateBodySchema), updateUser);
router.delete("/:id", validate(UserParamsSchema, "params"), deleteUser);

export const userRouter = router;
