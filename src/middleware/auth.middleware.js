import ApiError from "../utils/apiError.js";
import { verifyToken } from "../utils/jwt.js";

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError("Authentication token is required", 401);
    }

    const token = authHeader.split(" ")[1];
    req.user = verifyToken(token);

    next();
  } catch (error) {
    next(error);
  }
};

export const authorizeRoles = (...roles) => {
  return async (req, res, next) => {
    try {
      if (!req.user || !roles.includes(req.user.role)) {
        throw new ApiError("You are not authorized to access this resource", 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
