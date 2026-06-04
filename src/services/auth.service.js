import bcrypt from "bcrypt";
import { User } from "../models/index.js";
import ApiError from "../utils/apiError.js";
import { generateToken } from "../utils/jwt.js";

const SALT_ROUNDS = 10;

export const registerUser = async ({ name, email, password }) => {
  try {
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      throw new ApiError("Email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin"
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
  } catch (error) {
    throw error;
  }
};

export const loginUser = async ({ email, password }) => {
  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new ApiError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new ApiError("Invalid email or password", 401);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };
  } catch (error) {
    throw error;
  }
};
