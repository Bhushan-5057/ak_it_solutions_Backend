import { Router } from "express";
import {
  getSelfProfile,
  updateSelfProfile
} from "../controllers/profile.controller.js";
import {
  authenticate,
  authorizeRoles
} from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";
import { updateProfileValidation } from "../validations/profile.validation.js";

const router = Router();

router.get("/", authenticate, authorizeRoles("admin"), getSelfProfile);
router.put(
  "/",
  authenticate,
  authorizeRoles("admin"),
  validate(updateProfileValidation),
  updateSelfProfile
);

export default router;
