import Joi from "joi";

const serviceOptions = [
  "Website Development",
  "Mobile App Development",
  "SaaS Application Development"
];

export const createContactValidation = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().lowercase().email().max(191).required(),
  service: Joi.string().trim().valid(...serviceOptions).required(),
  message: Joi.string().trim().min(10).max(5000).required()
});
