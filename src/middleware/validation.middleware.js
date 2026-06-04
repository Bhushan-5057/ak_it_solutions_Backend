import ApiError from "../utils/apiError.js";

const validate = (schema) => {
  return async (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        const message = error.details.map((detail) => detail.message).join(", ");
        throw new ApiError(message, 400);
      }

      req.body = value;
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default validate;
