import { Router } from "express";
import {
  createBlog,
  deleteBlog,
  getBlogById,
  getBlogBySlug,
  getBlogs,
  updateBlog
} from "../controllers/blogs.controller.js";
import {
  authenticate,
  authorizeRoles
} from "../middleware/auth.middleware.js";
import { normalizeBlogPayload } from "../middleware/blogPayload.middleware.js";
import { uploadBlogImages } from "../middleware/upload.middleware.js";
import validate from "../middleware/validation.middleware.js";
import {
  createBlogValidation,
  updateBlogValidation
} from "../validations/blogs.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  uploadBlogImages,
  normalizeBlogPayload,
  validate(createBlogValidation),
  createBlog
);

router.get("/", getBlogs);
router.get("/slug/:slug", getBlogBySlug);
router.get("/id/:id", getBlogById);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  uploadBlogImages,
  normalizeBlogPayload,
  validate(updateBlogValidation),
  updateBlog
);

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  deleteBlog
);

export default router;
