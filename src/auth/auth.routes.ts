import { Router } from "express";

import { RegisterSchema, LoginSchema } from "./auth.schema";
import { validate } from "@/middlewares/validate.middleware";
import { isAuthenticated } from "@/middlewares/auth.middleware";
import { register, login, logout, me } from "@/controllers/auth.controller";

const router = Router();

router.post("/register", validate(RegisterSchema), register);
router.post("/login", validate(LoginSchema), login);
router.post("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, me);

export const authRouter = router;
