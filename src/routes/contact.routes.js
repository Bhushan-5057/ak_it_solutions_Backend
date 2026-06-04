import { Router } from "express";
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts
} from "../controllers/contact.controller.js";
import {
  authenticate,
  authorizeRoles
} from "../middleware/auth.middleware.js";
import validate from "../middleware/validation.middleware.js";
import { createContactValidation } from "../validations/contact.validation.js";

const router = Router();

router.post("/", validate(createContactValidation), createContact);

router.get(
  "/",
  authenticate,
  authorizeRoles("admin"),
  getContacts
);

router.get(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  getContactById
);

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  deleteContact
);

export default router;
