import Joi from "joi";
import { nameSchema, passwordSchema } from "./auth.validation.js";

export const updateProfileValidation = Joi.object({
  name: nameSchema.optional(),
  password: passwordSchema.optional()
})
  .min(1)
  .messages({
    "object.min": "At least one of name or password is required"
  });
