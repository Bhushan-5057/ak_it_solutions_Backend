import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import validate from "../middleware/validation.middleware.js";
import {
  loginValidation,
  registerValidation
} from "../validations/auth.validation.js";

const router = Router();

router.post("/register", validate(registerValidation), register);
router.post("/login", validate(loginValidation), login);

export default router;
