import Joi from "joi";

export const nameSchema = Joi.string()
  .trim()
  .min(3)
  .max(50)
  .pattern(/^[A-Za-z ]+$/)
  .messages({
    "string.pattern.base": "Name must contain only alphabets and spaces"
  });

export const passwordSchema = Joi.string()
  .min(6)
  .max(15)
  .pattern(/^(?=.{6,15}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Z].*$/)
  .messages({
    "string.pattern.base":
      "Password must start with an uppercase letter and contain uppercase, lowercase, number, and special character"
  });

export const registerValidation = Joi.object({
  name: nameSchema.required(),
  email: Joi.string().trim().email().required(),
  password: passwordSchema.required()
});

export const loginValidation = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required()
});
