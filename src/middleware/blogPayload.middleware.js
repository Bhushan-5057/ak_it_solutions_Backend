import ApiError from "../utils/apiError.js";

const parseJsonField = (payload, field) => {
  if (typeof payload[field] !== "string") {
    return;
  }

  try {
    payload[field] = JSON.parse(payload[field]);
  } catch (error) {
    throw new ApiError(`${field} must be valid JSON`, 400);
  }
};

export const normalizeBlogPayload = (req, res, next) => {
  try {
    parseJsonField(req.body, "tags");
    parseJsonField(req.body, "content");

    if (req.files?.iconImage?.[0]) {
      req.body.iconImageFile = true;
    }

    if (req.files?.coverImage?.[0]) {
      req.body.coverImageFile = true;
    }

    next();
  } catch (error) {
    next(error);
  }
};
