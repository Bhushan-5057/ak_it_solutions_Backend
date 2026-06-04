import User from "./user.model.js";
import Blog from "./blogs.model.js";
import Contact from "./contact.model.js";

User.hasMany(Blog, {
  foreignKey: "createdBy",
  as: "blogs"
});

Blog.belongsTo(User, {
  foreignKey: "createdBy",
  as: "creator"
});

const models = {
  User,
  Blog,
  Contact
};

export default models;
export { User, Blog, Contact };
