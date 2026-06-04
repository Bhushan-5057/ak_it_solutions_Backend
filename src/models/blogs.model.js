import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Blog = sequelize.define(
  "Blog",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },

    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },

    category: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    excerpt: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    author: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    iconName: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    iconImageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },

    iconImagePublicId: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    coverImageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },

    coverImagePublicId: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    readTime: {
      type: DataTypes.STRING(50),
      allowNull: false
    },

    publishedAt: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    tags: {
      type: DataTypes.JSON,
      allowNull: false
    },

    content: {
      type: DataTypes.JSON,
      allowNull: false
    },

    createdBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: "users",
        key: "id"
      }
    }
  },
  {
    tableName: "blogs"
  }
);

export default Blog;
