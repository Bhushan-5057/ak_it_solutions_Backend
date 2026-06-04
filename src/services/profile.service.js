import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import ApiError from "../utils/apiError.js";

const SALT_ROUNDS = 10;

const serializeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role
});

export const getProfile = async (userId) => {
  try {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new ApiError("User not found", 404);
    }

    return serializeUser(user);
  } catch (error) {
    throw error;
  }
};

export const updateProfile = async (userId, payload) => {
  try {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new ApiError("User not found", 404);
    }

    if (payload.name !== undefined) {
      user.name = payload.name;
    }

    if (payload.password !== undefined) {
      user.password = await bcrypt.hash(payload.password, SALT_ROUNDS);
    }

    await user.save();

    return serializeUser(user);
  } catch (error) {
    throw error;
  }
};
