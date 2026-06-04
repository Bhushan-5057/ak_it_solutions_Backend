import Joi from "joi";

const slugSchema = Joi.string()
  .trim()
  .lowercase()
  .min(3)
  .max(255)
  .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .messages({
    "string.pattern.base":
      "Slug must contain lowercase letters, numbers, and hyphens only"
  });

const tagsSchema = Joi.array()
  .items(Joi.string().trim().min(1).max(50))
  .min(1);

const contentBlockSchema = Joi.object().unknown(true);

const blogBodySchema = {
  title: Joi.string().trim().min(3).max(255),
  slug: slugSchema.strip(),
  category: Joi.string().trim().min(2).max(100),
  excerpt: Joi.string().trim().min(10),
  author: Joi.string().trim().min(2).max(100).strip(),
  iconName: Joi.string().trim().min(1).max(100),
  iconImageFile: Joi.boolean(),
  coverImageFile: Joi.boolean(),
  readTime: Joi.string().trim().min(2).max(50),
  publishedAt: Joi.date().iso().strip(),
  tags: tagsSchema,
  content: Joi.alternatives().try(
    Joi.array().items(contentBlockSchema).min(1),
    Joi.object().unknown(true)
  )
};

export const createBlogValidation = Joi.object({
  title: blogBodySchema.title.required(),
  category: blogBodySchema.category.required(),
  excerpt: blogBodySchema.excerpt.required(),
  iconName: blogBodySchema.iconName.required(),
  readTime: blogBodySchema.readTime.required(),
  tags: blogBodySchema.tags.required(),
  content: blogBodySchema.content.required()
});

export const updateBlogValidation = Joi.object(blogBodySchema)
  .min(1)
  .messages({
    "object.min": "At least one blog field is required"
  });
