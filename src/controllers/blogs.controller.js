import {
  createBlogService,
  deleteBlogService,
  getBlogByIdService,
  getBlogBySlugService,
  getBlogsService,
  updateBlogService
} from "../services/blogs.service.js";

export const createBlog = async (req, res, next) => {
  try {
    const blog = await createBlogService(req.body, req.user, req.files);

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogs = async (req, res, next) => {
  try {
    const blogs = await getBlogsService(req.query);

    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs.data,
      meta: blogs.meta
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogById = async (req, res, next) => {
  try {
    const blog = await getBlogByIdService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await getBlogBySlugService(req.params.slug);
    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
    const blog = await updateBlogService(req.params.id, req.body, req.files);

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
    await deleteBlogService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
