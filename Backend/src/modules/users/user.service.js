import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

import User from "./user.model.js";
import appError from "../../utils/appError.js";
import { isValidTimeZone } from "../../utils/date.utils.js";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72),
  timeZone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(72),
});

const createToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

export const registerUser = async (data) => {
  const result = registerSchema.safeParse(data);

  if (!result.success) {
    throw appError("Invalid registration data", 400);
  }

  const { name, email, password, timeZone } = result.data;

  const normalizedEmail = email.toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw appError("Email already registered", 409);
  }

  const selectedTimeZone = timeZone || "Asia/Dhaka";

  if (!isValidTimeZone(selectedTimeZone)) {
    throw appError("Invalid timezone", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    timeZone: selectedTimeZone,
  });

  const token = createToken(user._id.toString());

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      timeZone: user.timeZone,
    },
    token,
  };
};

export const loginUser = async (data) => {
  const result = loginSchema.safeParse(data);

  if (!result.success) {
    throw appError("Invalid login data", 400);
  }

  const { email, password } = result.data;

  const user = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  if (!user) {
    throw appError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    throw appError("Invalid email or password", 401);
  }

  const token = createToken(user._id.toString());

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      timeZone: user.timeZone,
    },
    token,
  };
};

export const getMyProfile = async (userId) => {
  const user = await User.findById(userId).select(
    "_id name email timeZone createdAt"
  );

  if (!user) {
    throw appError("User not found", 404);
  }

  return user;
};