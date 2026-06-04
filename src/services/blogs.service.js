import { Blog, User } from "../models/index.js";
import { Op } from "sequelize";
import ApiError from "../utils/apiError.js";
import {
  buildListQueryOptions,
  buildPaginatedResponse
} from "../utils/listQuery.js";
import {
  deleteCloudinaryImage,
  uploadImageBuffer
} from "../utils/cloudinaryUpload.js";

const includeCreator = [
  {
    model: User,
    as: "creator",
    attributes: ["id", "name", "email"]
  }
];

const sanitizeBlogPayload = (payload) => {
  const {
    iconImageFile,
    coverImageFile,
    author,
    publishedAt,
    slug,
    ...blogPayload
  } = payload;

  return blogPayload;
};

const getCurrentDateOnly = () => new Date().toISOString().slice(0, 10);

const slugifyTitle = (title) => {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 240);
};

const getUniqueSlug = async (title, excludeBlogId = null) => {
  const baseSlug = slugifyTitle(title);

  if (!baseSlug) {
    throw new ApiError("Title must contain letters or numbers to generate slug", 400);
  }

  let slug = baseSlug;
  let counter = 2;

  while (true) {
    const where = { slug };

    if (excludeBlogId) {
      where.id = {
        [Op.ne]: excludeBlogId
      };
    }

    const existingBlog = await Blog.findOne({ where });

    if (!existingBlog) {
      return slug;
    }

    const suffix = `-${counter}`;
    slug = `${baseSlug.slice(0, 255 - suffix.length)}${suffix}`;
    counter += 1;
  }
};

const getBlogAuthor = async (authUser) => {
  let user = null;

  if (authUser?.id) {
    user = await User.findByPk(authUser.id, {
      attributes: ["id", "name", "email"]
    });
  }

  if (!user && authUser?.email) {
    user = await User.findOne({
      where: {
        email: authUser.email
      },
      attributes: ["id", "name", "email"]
    });
  }

  if (!user) {
    throw new ApiError("Admin user not found. Please login again.", 401);
  }

  return {
    id: user.id,
    name: user.name
  };
};

const buildImagePayload = async (files, currentBlog = null) => {
  const imagePayload = {};

  if (files?.iconImage?.[0]) {
    const uploadedIcon = await uploadImageBuffer(
      files.iconImage[0],
      "ak-it-solution/blog-icons"
    );

    if (currentBlog?.iconImagePublicId) {
      await deleteCloudinaryImage(currentBlog.iconImagePublicId);
    }

    imagePayload.iconImageUrl = uploadedIcon.url;
    imagePayload.iconImagePublicId = uploadedIcon.publicId;
  }

  if (files?.coverImage?.[0]) {
    const uploadedCover = await uploadImageBuffer(
      files.coverImage[0],
      "ak-it-solution/blog-covers"
    );

    if (currentBlog?.coverImagePublicId) {
      await deleteCloudinaryImage(currentBlog.coverImagePublicId);
    }

    imagePayload.coverImageUrl = uploadedCover.url;
    imagePayload.coverImagePublicId = uploadedCover.publicId;
  }

  return imagePayload;
};

export const createBlogService = async (payload, authUser, files) => {
  const blogPayload = sanitizeBlogPayload(payload);
  const [slug, author] = await Promise.all([
    getUniqueSlug(blogPayload.title),
    getBlogAuthor(authUser)
  ]);

  const imagePayload = await buildImagePayload(files);
  const blog = await Blog.create({
    ...blogPayload,
    slug,
    author: author.name,
    publishedAt: getCurrentDateOnly(),
    ...imagePayload,
    createdBy: author.id
  });

  return Blog.findByPk(blog.id, {
    include: includeCreator
  });
};

export const getBlogsService = async (query = {}) => {
  const listOptions = buildListQueryOptions({
    query,
    searchableFields: [
      "title",
      "slug",
      "category",
      "excerpt",
      "author",
      "readTime"
    ],
    allowedSortFields: [
      "id",
      "title",
      "slug",
      "category",
      "author",
      "readTime",
      "publishedAt",
      "createdAt",
      "updatedAt"
    ],
    exactFilters: ["category", "author", "createdBy"],
    dateFilters: [
      {
        field: "publishedAt",
        from: "publishedFrom",
        to: "publishedTo"
      },
      {
        field: "createdAt",
        from: "createdFrom",
        to: "createdTo"
      }
    ]
  });

  const { rows, count } = await Blog.findAndCountAll({
    where: listOptions.where,
    include: includeCreator,
    order: [[listOptions.sortBy, listOptions.sortOrder]],
    limit: listOptions.limit,
    offset: listOptions.offset,
    distinct: true
  });

  return buildPaginatedResponse({
    rows,
    count,
    ...listOptions
  });
};

export const getBlogByIdService = async (id) => {
  const blog = await Blog.findByPk(id, {
    include: includeCreator
  });

  if (!blog) {
    throw new ApiError("Blog not found", 404);
  }

  return blog;
};

export const getBlogBySlugService = async (slug) => {
  const blog = await Blog.findOne({
    where: { slug },
    include: includeCreator
  }); 

  if (!blog) {
    throw new ApiError("Blog not found", 404);
  }

  return blog;
};

export const updateBlogService = async (id, payload, files) => {
  const blogPayload = sanitizeBlogPayload(payload);
  const blog = await Blog.findByPk(id);

  if (!blog) {
    throw new ApiError("Blog not found", 404);
  }

  if (blogPayload.title && blogPayload.title !== blog.title) {
    blogPayload.slug = await getUniqueSlug(blogPayload.title, blog.id);
  }

  const imagePayload = await buildImagePayload(files, blog);

  await blog.update({
    ...blogPayload,
    ...imagePayload
  });

  return Blog.findByPk(blog.id, {
    include: includeCreator
  });
};

export const deleteBlogService = async (id) => {
  const blog = await Blog.findByPk(id);

  if (!blog) {
    throw new ApiError("Blog not found", 404);
  }

  await blog.destroy();

  await deleteCloudinaryImage(blog.iconImagePublicId);
  await deleteCloudinaryImage(blog.coverImagePublicId);
};
