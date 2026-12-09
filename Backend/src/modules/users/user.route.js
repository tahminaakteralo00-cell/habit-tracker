import express from "express";
import rateLimit from "express-rate-limit";

import {
  register,
  login,
  myProfile,
} from "./user.controller.js";

import authMiddleware from "../../middlewares/auth.middleware.js";

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Try again later.",
  },
});

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.get("/profile", authMiddleware, myProfile);

export default router;