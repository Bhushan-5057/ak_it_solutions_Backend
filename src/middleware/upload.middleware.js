import multer from "multer";
import ApiError from "../utils/apiError.js";

const storage = multer.memoryStorage();

const imageFileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    cb(new ApiError("Only image files are allowed", 400));
    return;
  }

  cb(null, true);
};

export const uploadBlogImages = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
}).fields([
  { name: "iconImage", maxCount: 1 },
  { name: "coverImage", maxCount: 1 }
]);
