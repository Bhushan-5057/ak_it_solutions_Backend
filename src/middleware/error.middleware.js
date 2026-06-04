import jwt from "jsonwebtoken";
import { ValidationError, UniqueConstraintError } from "sequelize";

const formatSequelizeValidationError = (error) => {
  if (!error.errors?.length) {
    return error.message;
  }

  return error.errors.map((item) => item.message).join(", ");
};

const errorMiddleware = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";

  if (error instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = "Invalid authentication token";
  }

  if (error instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = "Authentication token has expired";
  }

  if (error instanceof UniqueConstraintError) {
    statusCode = 409;
    message = "Email already exists";
  }

  if (error instanceof ValidationError) {
    statusCode = 400;
    message = formatSequelizeValidationError(error);
  }

  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

export default errorMiddleware;
